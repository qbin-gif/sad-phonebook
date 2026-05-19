import { useMemo } from 'react'
import type { Contact } from '../types'

export function useSearch(
  contacts: Contact[],
  query: string,
  groupId: string | null
): Contact[] {
  return useMemo(() => {
    let result = contacts
    if (groupId) {
      result = result.filter(c => c.groupId === groupId)
    }
    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(
        c =>
          c.name.toLowerCase().includes(q) ||
          c.phone.includes(q) ||
          (c.email?.toLowerCase().includes(q) ?? false)
      )
    }
    return [...result].sort((a, b) => a.name.localeCompare(b.name, 'ko'))
  }, [contacts, query, groupId])
}
