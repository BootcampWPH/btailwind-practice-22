
import type { Task, UpdateTaskInput } from "@/types/task.types"

let tasks: Task[] = [
  { id: 1, title: "Memahami useQuery", completed: true },
  { id: 2, title: "Mencoba useMutation", completed: false },
  { id: 3, title: "Belajar invalidateQueries", completed: false },
]
let nextId = 4

const delay = (ms = 600): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))


export async function getTasks(): Promise<Task[]> {
  await delay()
  return tasks.map((task) => ({ ...task }))
}

export async function createTask(title: string): Promise<Task> {
  await delay()

  if (title.trim().length < 3) {
    throw new Error("Judul task minimal 3 karakter")
  }

  const newTask: Task = { id: nextId++, title: title.trim(), completed: false }
  tasks = [...tasks, newTask]
  return { ...newTask }
}

export async function updateTask(input: UpdateTaskInput): Promise<Task> {
  await delay()

  const current = tasks.find((task) => task.id === input.id)
  if (!current) throw new Error("Task tidak ditemukan")

  const updated: Task = { ...current, ...input }
  tasks = tasks.map((task) => (task.id === input.id ? updated : task))
  return { ...updated }
}

export async function deleteTask(id: number): Promise<number> {
  await delay()
  tasks = tasks.filter((task) => task.id !== id)
  return id
}
