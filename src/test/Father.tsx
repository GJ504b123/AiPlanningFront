import Son from "@/test/Son"
import { useState } from "react";
export default function Father(){
    const msg:string = "hello from father"
    const[count,setCount] = useState(0)
    const handleClickAdd = (data:number)=>{
        setCount(prev=>prev + data)
    }

    return(
        <>
        <Son msg={msg} handleClickAdd={handleClickAdd}  />
      <p>按钮被点击了{count}下</p>
        
        </>
    )
}