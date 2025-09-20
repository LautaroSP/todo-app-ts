import type { TODO_FILTERS } from "../const"
import { Filters } from "./Filters"

interface Props {
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
  filterSelected: typeof TODO_FILTERS[keyof typeof TODO_FILTERS]
  handleFilterChange: (filter: typeof TODO_FILTERS[keyof typeof TODO_FILTERS]) => void
}

export const Footer: React.FC<Props> = ({
  activeCount = 0,
  completedCount = 0,
  onClearCompleted,
  filterSelected,
  handleFilterChange
}) => {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> Tareas Pendientes
      </span>

      <Filters
        filterSelected={filterSelected}
        OnFilterChange={handleFilterChange}
      />

      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          Borrar completadas
        </button>
      )}
    </footer>
  )
}
