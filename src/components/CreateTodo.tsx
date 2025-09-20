import { useState } from "react"

interface Props{
    onSaveTodo: (title: string) => void
}

export const CreateTodo:React.FC<Props> = ({onSaveTodo}) => {
    const [inputValue, setInputValue] = useState('')
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
        event.preventDefault()
        onSaveTodo(inputValue)
        setInputValue('')
    }
    return(
        <form onSubmit = {handleSubmit}>
        <input className="new-todo" placeholder="¿Que no hicimos?" autoFocus value = {inputValue} 
        onChange={(evt) => {setInputValue(evt.target.value)}}>
        </input>
        </form>
    )
}