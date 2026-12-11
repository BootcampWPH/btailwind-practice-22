export interface Task {
  id: number
  title: string
  completed: boolean
}


export interface UpdateTaskInput {
  id: number
  title?: string
  completed?: boolean
}
