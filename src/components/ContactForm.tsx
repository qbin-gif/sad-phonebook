import { useState } from 'react'
import type { Contact, Group } from '../types'

interface ContactFormProps {
  groups: Group[]
  contacts: Contact[]
  existing?: Contact
  onSave: (data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

export default function ContactForm({
  groups,
  contacts,
  existing,
  onSave,
  onCancel,
}: ContactFormProps) {
  const [name, setName] = useState(existing?.name ?? '')
  const [phone, setPhone] = useState(existing?.phone ?? '')
  const [email, setEmail] = useState(existing?.email ?? '')
  const [address, setAddress] = useState(existing?.address ?? '')
  const [memo, setMemo] = useState(existing?.memo ?? '')
  const [groupId, setGroupId] = useState(existing?.groupId ?? groups[0]?.id ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const isDuplicate =
    name.trim().length > 0 &&
    contacts.some(c => c.name === name.trim() && c.id !== existing?.id)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = '이름을 입력해주세요.'
    if (!phone.trim()) e.phone = '전화번호를 입력해주세요.'
    else if (!/^[0-9+\-\s()]+$/.test(phone.trim())) e.phone = '숫자, +, -, 공백만 입력 가능합니다.'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onSave({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      address: address.trim() || undefined,
      memo: memo.trim() || undefined,
      groupId,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isDuplicate && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 text-xs px-3 py-2 rounded-lg">
          동일한 이름의 연락처가 이미 있습니다. 그래도 저장할 수 있습니다.
        </div>
      )}

      <Field label="이름" required error={errors.name}>
        <input
          autoFocus
          value={name}
          onChange={e => setName(e.target.value)}
          className={inputCls(!!errors.name)}
        />
      </Field>

      <Field label="전화번호" required error={errors.phone}>
        <input
          value={phone}
          onChange={e => setPhone(e.target.value)}
          inputMode="tel"
          className={inputCls(!!errors.phone)}
        />
      </Field>

      <Field label="이메일">
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          type="email"
          className={inputCls(false)}
        />
      </Field>

      <Field label="주소">
        <input
          value={address}
          onChange={e => setAddress(e.target.value)}
          className={inputCls(false)}
        />
      </Field>

      <Field label="그룹">
        <select
          value={groupId}
          onChange={e => setGroupId(e.target.value)}
          className={inputCls(false)}
        >
          {groups.map(g => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="메모">
        <textarea
          value={memo}
          onChange={e => setMemo(e.target.value)}
          rows={3}
          className={`${inputCls(false)} resize-none`}
        />
      </Field>

      <div className="flex justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100"
        >
          취소
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg text-sm bg-blue-500 text-white hover:bg-blue-600"
        >
          저장
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

function inputCls(hasError: boolean) {
  return `w-full border ${hasError ? 'border-red-400' : 'border-gray-200'} rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-gray-50 focus:bg-white`
}
