import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { supabase } from '../lib/supabase'
import type { Group } from '../types'

interface GroupRow {
  id: string
  name: string
  is_default: boolean
}

function toGroup(row: GroupRow): Group {
  return {
    id: row.id,
    name: row.name,
    isDefault: row.is_default,
  }
}

export function useGroups() {
  const [groups, setGroups] = useState<Group[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('groups')
      .select('*')
      .then(({ data }) => {
        if (data) setGroups((data as GroupRow[]).map(toGroup))
        setLoading(false)
      })
  }, [])

  const addGroup = useCallback((name: string) => {
    const group: Group = { id: uuidv4(), name, isDefault: false }
    setGroups(prev => [...prev, group])
    void supabase.from('groups').insert({ id: group.id, name, is_default: false }).then()
  }, [])

  const updateGroup = useCallback((id: string, name: string) => {
    setGroups(prev => prev.map(g => (g.id === id ? { ...g, name } : g)))
    void supabase.from('groups').update({ name }).eq('id', id).then()
  }, [])

  const deleteGroup = useCallback((id: string) => {
    setGroups(prev => prev.filter(g => g.id !== id))
    void supabase.from('groups').delete().eq('id', id).then()
  }, [])

  return { groups, loading, addGroup, updateGroup, deleteGroup }
}
