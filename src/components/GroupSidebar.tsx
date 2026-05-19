import { useState } from 'react'
import type { Contact, Group } from '../types'
import Modal from './Modal'
import ConfirmDialog from './ConfirmDialog'

interface GroupSidebarProps {
  groups: Group[]
  contacts: Contact[]
  selectedGroupId: string | null
  onSelect: (id: string | null) => void
  onAddGroup: (name: string) => void
  onUpdateGroup: (id: string, name: string) => void
  onDeleteGroup: (id: string) => void
}

export default function GroupSidebar({
  groups,
  contacts,
  selectedGroupId,
  onSelect,
  onAddGroup,
  onUpdateGroup,
  onDeleteGroup,
}: GroupSidebarProps) {
  const [showAdd, setShowAdd] = useState(false)
  const [editTarget, setEditTarget] = useState<Group | null>(null)
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState('')

  const countFor = (id: string) => contacts.filter(c => c.groupId === id).length

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAddGroup(inputValue.trim())
      setInputValue('')
      setShowAdd(false)
    }
  }

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (editTarget && inputValue.trim()) {
      onUpdateGroup(editTarget.id, inputValue.trim())
      setEditTarget(null)
      setInputValue('')
    }
  }

  return (
    <aside className="w-60 h-full flex flex-col bg-white border-r border-gray-200">
      <div className="px-4 py-3 border-b border-gray-100">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">그룹</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-2 space-y-0.5 px-2">
        <GroupItem
          label="전체"
          count={contacts.length}
          active={selectedGroupId === null}
          onClick={() => onSelect(null)}
        />
        {groups.map(g => (
          <div key={g.id} className="group/item flex items-center gap-1">
            <div className="flex-1 min-w-0">
              <GroupItem
                label={g.name}
                count={countFor(g.id)}
                active={selectedGroupId === g.id}
                onClick={() => onSelect(g.id)}
              />
            </div>
            {!g.isDefault && (
              <div className="flex shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity">
                <button
                  onClick={() => {
                    setEditTarget(g)
                    setInputValue(g.name)
                  }}
                  aria-label={`${g.name} 수정`}
                  className="p-1 text-gray-400 hover:text-blue-500 rounded text-xs"
                >
                  ✏️
                </button>
                <button
                  onClick={() => setDeleteTargetId(g.id)}
                  aria-label={`${g.name} 삭제`}
                  className="p-1 text-gray-400 hover:text-red-500 rounded text-xs"
                >
                  🗑
                </button>
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={() => {
            setInputValue('')
            setShowAdd(true)
          }}
          className="w-full py-2 text-xs text-blue-500 hover:bg-blue-50 rounded-lg transition"
        >
          + 그룹 추가
        </button>
      </div>

      {showAdd && (
        <Modal title="그룹 추가" onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <input
              autoFocus
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="그룹 이름"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm bg-blue-500 text-white hover:bg-blue-600 rounded-lg"
              >
                추가
              </button>
            </div>
          </form>
        </Modal>
      )}

      {editTarget && (
        <Modal title="그룹 수정" onClose={() => setEditTarget(null)}>
          <form onSubmit={handleEditSave} className="space-y-4">
            <input
              autoFocus
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="그룹 이름"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm bg-blue-500 text-white hover:bg-blue-600 rounded-lg"
              >
                저장
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleteTargetId && (
        <ConfirmDialog
          message="이 그룹을 삭제하면 포함된 연락처가 '기타'로 이동됩니다. 삭제하시겠습니까?"
          onConfirm={() => {
            onDeleteGroup(deleteTargetId)
            setDeleteTargetId(null)
          }}
          onCancel={() => setDeleteTargetId(null)}
        />
      )}
    </aside>
  )
}

function GroupItem({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition ${
        active
          ? 'bg-blue-50 text-blue-600 font-medium'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      <span className="truncate">{label}</span>
      <span className={`text-xs ml-1 shrink-0 ${active ? 'text-blue-400' : 'text-gray-400'}`}>
        {count}
      </span>
    </button>
  )
}
