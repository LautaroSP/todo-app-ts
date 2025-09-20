import { useState } from "react"
import { Todos } from "./components/Todos.tsx"
import { TODO_FILTERS } from "./const.ts"
import { Footer } from "./components/Footer.tsx"
import { Header } from "./components/Header.tsx"

const mockTodos = [
  { id: '2', title: 'Learn TypeScript', completed: false },
  { id: '1', title: 'Build a Todo App', completed: true },
]

const App = () => {
  const [todos, setTodos] = useState(mockTodos)
  const [filterSelected, setFilterSelected] = useState<
    typeof TODO_FILTERS[keyof typeof TODO_FILTERS]
  >(TODO_FILTERS.ALL)

  const removeAllCompleted = (): void => {
    const newTodos = todos.filter(todo => !todo.completed)
    setTodos(newTodos)
  }
  const handleRemove = (id: string): void => {
    const newTodos = todos.filter(todo => todo.id !== id)
    setTodos(newTodos)
  }

  const handleCompleted = (id: string, completed: boolean): void => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed }
      }
      return todo
    })
    setTodos(newTodos)
  }

  const handleFilterChange = (
    filter: typeof TODO_FILTERS[keyof typeof TODO_FILTERS]
  ): void => {
    setFilterSelected(filter)
  }

  const handleAddTodo = (title: string): void => {
    const newTodo = {
      id: crypto.randomUUID(),
      title,
      completed: false
    }
    const newTodos = [...todos, newTodo]
    setTodos(newTodos)
  }
  const filteredTodos = todos.filter(todo => {
    if (filterSelected === TODO_FILTERS.ACTIVE) return !todo.completed
    if (filterSelected === TODO_FILTERS.COMPLETED) return todo.completed
    return true // ✅ no "return todo", porque debe devolver boolean
  })

  return (
    <div className="todoapp">
      <Header onAddTodo={handleAddTodo}/>
      <Todos
        onToggleCompleted={handleCompleted}
        onRemoveTodo={handleRemove}
        todos={filteredTodos}
      />

      <Footer
        filterSelected={filterSelected}
        handleFilterChange={handleFilterChange} // ✅ acá mandamos la función real
        onClearCompleted={removeAllCompleted}
        activeCount={todos.filter(todo => !todo.completed).length}
        completedCount={todos.filter(todo => todo.completed).length}
      />
    </div>
  )
}

export default App
