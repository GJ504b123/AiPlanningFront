
//法 1
// export default function Son(props:{msg:string}) {
//   return (
//     <div>
//       <h1>{props.msg}</h1>

//     </div>
//   )
// }
//法 2
import {Button} from 'antd'
interface SonProps{
msg:string,handleClickAdd:(num:number)=>void,
}
export default function Son({msg,handleClickAdd}:SonProps) {
  return (
    <div>
      <h1>{msg}</h1>
      <Button onClick={()=>handleClickAdd(1)}>+1</Button>
      <Button onClick={()=>handleClickAdd(2)}>+2</Button>
      <Button onClick={()=>handleClickAdd(3)}>+3</Button>
    </div>
  )
}