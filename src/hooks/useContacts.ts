import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { supabase } from '../lib/supabase'
import type { Contact } from '../types'

interface ContactRow {
  id: string
  name: string
  phone: string
  email: string | null
  address: string | null
  memo: string | null
  group_id: string
  created_at: string
  updated_at: string
}

function toContact(row: ContactRow): Contact {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email ?? undefined,
    address: row.address ?? undefined,
    memo: row.memo ?? undefined,
    groupId: row.group_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('contacts')
      .select('*')
      .then(({ data }) => {
        if (data) setContacts((data as ContactRow[]).map(toContact))
        setLoading(false)
      })
  }, [])

  const addContact = useCallback((data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString()
    const contact: Contact = { ...data, id: uuidv4(), createdAt: now, updatedAt: now }
    setContacts(prev => [...prev, contact])
    void supabase.from('contacts').insert({
      id: contact.id,
      name: contact.name,
      phone: contact.phone,
      email: contact.email ?? null,
      address: contact.address ?? null,
      memo: contact.memo ?? null,
      group_id: contact.groupId,
      created_at: now,
      updated_at: now,
    }).then()
  }, [])

  const updateContact = useCallback((id: string, data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString()
    setContacts(prev =>
      prev.map(c => (c.id === id ? { ...c, ...data, updatedAt: now } : c))
    )
    void supabase.from('contacts').update({
      name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      address: data.address ?? null,
      memo: data.memo ?? null,
      group_id: data.groupId,
      updated_at: now,
    }).eq('id', id).then()
  }, [])

  const deleteContact = useCallback((id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id))
    void supabase.from('contacts').delete().eq('id', id).then()
  }, [])

  const deleteContacts = useCallback((ids: string[]) => {
    setContacts(prev => prev.filter(c => !ids.includes(c.id)))
    void supabase.from('contacts').delete().in('id', ids).then()
  }, [])

  const migrateGroupContacts = useCallback((fromGroupId: string, toGroupId: string) => {
    const now = new Date().toISOString()
    setContacts(prev =>
      prev.map(c =>
        c.groupId === fromGroupId ? { ...c, groupId: toGroupId, updatedAt: now } : c
      )
    )
    void supabase
      .from('contacts')
      .update({ group_id: toGroupId, updated_at: now })
      .eq('group_id', fromGroupId)
      .then()
  }, [])

  return { contacts, loading, addContact, updateContact, deleteContact, deleteContacts, migrateGroupContacts }
}
