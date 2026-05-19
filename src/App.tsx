import { useState } from 'react'
import type { Contact } from './types'
import { useContacts } from './hooks/useContacts'
import { useGroups } from './hooks/useGroups'
import { useSearch } from './hooks/useSearch'
import SearchBar from './components/SearchBar'
import GroupSidebar from './components/GroupSidebar'
import ContactList from './components/ContactList'
import ContactForm from './components/ContactForm'
import ContactDetail from './components/ContactDetail'
import Modal from './components/Modal'
import ConfirmDialog from './components/ConfirmDialog'

type Mode = 'add' | 'detail' | 'edit' | 'confirmDelete' | null

export default function App() {
  const { contacts, loading: contactsLoading, addContact, updateContact, deleteContact, deleteContacts, migrateGroupContacts } =
    useContacts()
  const { groups, loading: groupsLoading, addGroup, updateGroup, deleteGroup } = useGroups()
  const isLoading = contactsLoading || groupsLoading

  const [query, setQuery] = useState('')
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [openContact, setOpenContact] = useState<Contact | null>(null)
  const [mode, setMode] = useState<Mode>(null)
  const [showBulkConfirm, setShowBulkConfirm] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filtered = useSearch(contacts, query, selectedGroupId)

  const handleAddContact = (data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    addContact(data)
    setMode(null)
  }

  const handleUpdateContact = (data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!openContact) return
    updateContact(openContact.id, data)
    setOpenContact(prev => (prev ? { ...prev, ...data, updatedAt: new Date().toISOString() } : null))
    setMode('detail')
  }

  const handleDeleteContact = () => {
    if (!openContact) return
    deleteContact(openContact.id)
    setOpenContact(null)
    setMode(null)
  }

  const handleBulkDelete = () => {
    deleteContacts(selectedIds)
    setSelectedIds([])
    setShowBulkConfirm(false)
  }

  const handleDeleteGroup = (id: string) => {
    migrateGroupContacts(id, 'other')
    deleteGroup(id)
    if (selectedGroupId === id) setSelectedGroupId(null)
  }

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]))
  }

  const openDetail = (contact: Contact) => {
    setOpenContact(contact)
    setMode('detail')
  }

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3 text-gray-400">
          <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">불러오는 중...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* ── 헤더 ── */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 shrink-0 z-10">
        <button
          className="md:hidden p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg"
          onClick={() => setSidebarOpen(v => !v)}
          aria-label="메뉴 열기"
        >
          ☰
        </button>
        <span className="font-bold text-gray-800 text-base shrink-0 hidden sm:block">📒 전화번호부</span>
        <SearchBar value={query} onChange={setQuery} />
        <button
          onClick={() => setMode('add')}
          aria-label="연락처 추가"
          className="shrink-0 flex items-center gap-1 px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition"
        >
          <span>+</span>
          <span className="hidden sm:inline">추가</span>
        </button>
      </header>

      {/* ── 본문 ── */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* 모바일 오버레이 */}
        {sidebarOpen && (
          <div
            className="absolute inset-0 z-20 bg-black/30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* 사이드바 */}
        <div
          className={`
            absolute inset-y-0 left-0 z-30
            md:relative md:z-auto
            transition-transform duration-200
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}
        >
          <GroupSidebar
            groups={groups}
            contacts={contacts}
            selectedGroupId={selectedGroupId}
            onSelect={id => {
              setSelectedGroupId(id)
              setSidebarOpen(false)
            }}
            onAddGroup={addGroup}
            onUpdateGroup={updateGroup}
            onDeleteGroup={handleDeleteGroup}
          />
        </div>

        {/* 메인 */}
        <main className="flex-1 overflow-y-auto flex flex-col">
          {/* 다중 선택 툴바 */}
          {selectedIds.length > 0 && (
            <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 flex items-center justify-between shrink-0">
              <span className="text-sm text-blue-600 font-medium">{selectedIds.length}명 선택됨</span>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedIds([])}
                  className="text-xs text-gray-500 hover:text-gray-700"
                >
                  선택 해제
                </button>
                <button
                  onClick={() => setShowBulkConfirm(true)}
                  className="text-xs text-red-500 hover:text-red-700 font-medium"
                >
                  선택 삭제
                </button>
              </div>
            </div>
          )}

          {/* 연락처 목록 / 빈 상태 */}
          {contacts.length === 0 ? (
            <EmptyAll onAdd={() => setMode('add')} />
          ) : filtered.length === 0 ? (
            <EmptySearch />
          ) : (
            <ContactList
              contacts={filtered}
              groups={groups}
              selectedIds={selectedIds}
              onToggleSelect={toggleSelect}
              onOpen={openDetail}
            />
          )}
        </main>
      </div>

      {/* ── 모달들 ── */}
      {mode === 'add' && (
        <Modal title="연락처 추가" onClose={() => setMode(null)}>
          <ContactForm
            groups={groups}
            contacts={contacts}
            onSave={handleAddContact}
            onCancel={() => setMode(null)}
          />
        </Modal>
      )}

      {mode === 'detail' && openContact && (
        <Modal
          title="연락처 정보"
          onClose={() => {
            setOpenContact(null)
            setMode(null)
          }}
        >
          <ContactDetail
            contact={openContact}
            groups={groups}
            onEdit={() => setMode('edit')}
            onDelete={() => setMode('confirmDelete')}
            onClose={() => {
              setOpenContact(null)
              setMode(null)
            }}
          />
        </Modal>
      )}

      {mode === 'edit' && openContact && (
        <Modal title="연락처 수정" onClose={() => setMode('detail')}>
          <ContactForm
            groups={groups}
            contacts={contacts}
            existing={openContact}
            onSave={handleUpdateContact}
            onCancel={() => setMode('detail')}
          />
        </Modal>
      )}

      {mode === 'confirmDelete' && openContact && (
        <ConfirmDialog
          message={`"${openContact.name}"을(를) 삭제하시겠습니까?`}
          onConfirm={handleDeleteContact}
          onCancel={() => setMode('detail')}
        />
      )}

      {showBulkConfirm && (
        <ConfirmDialog
          message={`선택한 ${selectedIds.length}명의 연락처를 삭제하시겠습니까?`}
          onConfirm={handleBulkDelete}
          onCancel={() => setShowBulkConfirm(false)}
        />
      )}
    </div>
  )
}

function EmptyAll({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 py-20 text-center px-4">
      <div className="text-5xl mb-4">📒</div>
      <p className="text-gray-500 text-sm mb-4">아직 연락처가 없습니다.</p>
      <button
        onClick={onAdd}
        className="px-5 py-2.5 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition"
      >
        첫 연락처 추가하기
      </button>
    </div>
  )
}

function EmptySearch() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 py-20 text-center px-4">
      <div className="text-4xl mb-3">🔍</div>
      <p className="text-gray-400 text-sm">검색 결과가 없습니다.</p>
    </div>
  )
}
