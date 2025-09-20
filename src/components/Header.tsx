import { CreateTodo } from "./CreateTodo"

interface Props{
    onAddTodo: (title: string) => void
}


export const Header : React.FC<Props> = ({onAddTodo}) => {
    return(
        <header className="header">
            <h1>todos<img
            style={{width: '32px', height: 'auto'}}
            src="https://static.vecteezy.com/system/resources/previews/003/529/153/non_2x/business-to-do-list-flat-icon-modern-style-vector.jpg"
            alt="logo"/></h1>
            
        <CreateTodo onSaveTodo={onAddTodo} />
        </header>
    )
}