import {useState} from 'react'
import DisplayButon from './DisplayButton'


export default function CountApp(){
    const[count,setCount] = useState(0)
    const increment =()=>{
        setCount(prev =>prev +1)
    }
    return(
        <>
            <DisplayButon count={count} onIncrement={increment} />
            
        </>
    )
}