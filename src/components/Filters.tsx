import { TODO_FILTERS , FILTERS_BUTTONS} from "../const";


interface Props{
    filterSelected:typeof TODO_FILTERS[keyof typeof TODO_FILTERS]
    OnFilterChange: (filter: typeof TODO_FILTERS[keyof typeof TODO_FILTERS]) => void
}

export const Filters: React.FC<Props> = ({
    filterSelected,
    OnFilterChange}) =>
    {
        const handleClick = (filter: typeof TODO_FILTERS[keyof typeof TODO_FILTERS]) => (event: React.MouseEvent) => {
            event.preventDefault()
            OnFilterChange(filter)
        }
        return(
            <ul className="filters">
                {
                    Object.entries(FILTERS_BUTTONS).map(([key, { href, literal}]) => {
                        const isSelected = key === filterSelected
                        return (
                            <li key={key}>
                                <a 
                                href = {href}
                                className={isSelected ? 'selected' : ''}
                                onClick={(handleClick(key as typeof TODO_FILTERS[keyof typeof TODO_FILTERS]))}>
                                    {literal}
                                </a>
                                </li>
                        )
                    })
                
                }
                </ul> 
        )
    }