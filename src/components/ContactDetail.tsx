import type { Contact, Group } from '../types'
import { getAvatarColor, getInitial } from '../utils/avatar'

interface ContactDetailProps {
  contact: Contact
  groups: Group[]
  onEdit: () => void
  onDelete: () => void
  onClose: () => void
}

export default function ContactDetail({
  contact,
  groups,
  onEdit,
  onDelete,
  onClose,
}: ContactDetailProps) {
  const group = groups.find(g => g.id === contact.groupId)

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center py-3">
        <div
          className={`w-20 h-20 rounded-full ${getAvatarColor(contact.name)} flex items-center justify-center text-white text-3xl font-bold mb-2 select-none`}
        >
          {getInitial(contact.name)}
        </div>
        <h3 className="text-lg font-semibold text-gray-800">{contact.name}</h3>
        {group && (
          <span className="mt-1 text-xs text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
            {group.name}
          </span>
        )}
      </div>

      <div className="divide-y divide-gray-100 text-sm">
        <Row label="전화번호" value={contact.phone} />
        {contact.email && <Row label="이메일" value={contact.email} />}
        {contact.address && <Row label="주소" value={contact.address} />}
        {contact.memo && <Row label="메모" value={contact.memo} />}
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onDelete}
          aria-label="연락처 삭제"
          className="px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg"
        >
          삭제
        </button>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            닫기
          </button>
          <button
            onClick={onEdit}
            className="px-4 py-2 text-sm bg-blue-500 text-white hover:bg-blue-600 rounded-lg"
          >
            편집
          </button>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 py-2.5">
      <span className="text-gray-400 w-20 shrink-0 text-xs pt-0.5">{label}</span>
      <span className="text-gray-800 break-all">{value}</span>
    </div>
  )
}
