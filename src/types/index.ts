export interface Contact {
  id: string
  name: string
  phone: string
  email?: string
  address?: string
  memo?: string
  groupId: string
  createdAt: string
  updatedAt: string
}

export interface Group {
  id: string
  name: string
  isDefault: boolean
}
