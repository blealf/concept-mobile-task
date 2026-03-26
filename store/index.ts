import { create } from 'zustand'

export type TodoType = {
  "userId": number,
  "id": number,
  "title": string,
  "completed": boolean
}

interface TodoStoreInterface {
  todos: TodoType[],
  setTodos: (data: TodoType[]) => void
  updateStatus: (id: number, completed: boolean) => void
}

export const useTodo = create<TodoStoreInterface>((set) => ({
  todos: [],
  setTodos: (data) => set({ todos: data }),
  updateStatus: (id, completed) => set((state) => ({
    todos: state.todos.map((val) => val.id === id ? { ...val, completed } : val)
  }))
}))