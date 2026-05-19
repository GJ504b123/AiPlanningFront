import { useState } from 'react'
import { Input } from 'antd';


type TodoAppProps ={
    onAdd:(newTodo:string)=>void
}
export default function TodoInput({onAdd}:TodoAppProps){
    const [input,setInput] = useState('')
    return (
        <>
            <Input value={input} onChange={(e)=>setInput(e.target.value)}/>
            <button onClick={()=>onAdd(input)}>添加</button>
        </>
    )
}