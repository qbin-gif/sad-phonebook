import type { Contact, Group } from '../types'
import { getAvatarColor, getInitial } from '../utils/avatar'

interface ContactListProps {
  contacts: Contact[]
  groups: Group[]
  selectedIds: string[]
  onToggleSelect: (id: string) => void
  onOpen: (contact: Contact) => void
}

export default function ContactList({
  contacts,
  groups,
  selectedIds,
  onToggleSelect,
  onOpen,
}: ContactListProps) {
  return (
    <ul className="divide-y divide-gray-100">
      {contacts.map(c => {
        const group = groups.find(g => g.id === c.groupId)
        const isSelected = selectedIds.includes(c.id)
        return (
          <li
            key={c.id}
            className={`flex items-center gap-3 px-4 py-3 transition-colors ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onToggleSelect(c.id)}
              onClick={e => e.stopPropagation()}
              aria-label={`${c.name} 선택`}
              className="w-4 h-4 accent-blue-500 shrink-0"
            />
            <button
              className="flex items-center gap-3 flex-1 min-w-0 text-left"
              onClick={() => onOpen(c)}
              aria-label={`${c.name} 상세보기`}
            >
              <div
                className={`w-10 h-10 rounded-full ${getAvatarColor(c.name)} flex items-center justify-center text-white font-bold text-sm shrink-0 select-none`}
              >
                {getInitial(c.name)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-medium text-gray-900 text-sm truncate">{c.name}</span>
                  {group && (
                    <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded shrink-0">
                      {group.name}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 truncate mt-0.5">{c.phone}</p>
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
