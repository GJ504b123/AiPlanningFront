import TodoInput from '@/test/TodoInput'
import { useState } from 'react'

export default function TodoApp(){
    type todos = {
        id:number;
        text:string
    }
    const [todos,setTodos] = useState<todos[]>([])
    const addTodo = (newTodo:string)=>{
        setTodos([...todos,{id:todos.length +1,text:newTodo}])
           }
           return(
            <>
                <TodoInput onAdd={addTodo}/>
                <ul>
                    {
                        todos.map((todo)=>{
                            return(
                                <li key={todo.id}>{todo.text}</li>
                            )
                        })
                    }
                </ul>
            </>
           )
}