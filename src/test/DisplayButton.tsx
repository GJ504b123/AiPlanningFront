import {Button} from 'antd'

interface CountAppProps{
    count:number,
    onIncrement:()=>void
}
export default function DisplayButon({count,onIncrement}:CountAppProps){
    return(
        <>
            <p>当前计数：{count}</p>
            <Button onClick={onIncrement}>点击</Button>
        </>
    )
}