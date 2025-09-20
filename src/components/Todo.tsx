import { type Todo as TodoType } from "../types"
interface Props extends TodoType
{
  onRemoveTodo: (id: string) => void;
  onToggleCompleted: (id: string, completed: boolean) => void;
} 


export const Todo:React.FC<Props> = ({id, title, completed, onRemoveTodo, onToggleCompleted}) => {
  return (
    <div className="view">
        <input className="toggle" type="checkbox" checked={completed} onChange= {(event) => {onToggleCompleted(id,event.target.checked)}} />
        <label>{title}</label>
        <button className="destroy" onClick={()=>{onRemoveTodo(id)}}></button>
</div>
  )
}