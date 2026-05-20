export type Filter = 'all' | 'active' | 'completed'

export type Task = {
  id: number
  name: string
  description: string
  quantity: number
  completed: boolean
}

export type NewTask = {
  name: string
  description: string
  quantity: number
}