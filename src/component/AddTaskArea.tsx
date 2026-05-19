import {Card,Input,Select,Button} from 'antd'
// import type {Task} from "@/api/task"
import {api} from "@/api/api"
import {useState} from "react"
interface AddTaskAreaProps{
    onFetch:()=>void

}

export default function AddTaskArea({onFetch}:AddTaskAreaProps){
      const [name, setName] = useState("");
      const [description, setDescription] = useState("");
      const [status, setStatus] = useState("待办");
      const [priority, setPriority] = useState("中");
  const handleAddTask = async () => {
    if (!name) return;
    await api.post("/tasks", { name, description, status, priority });
    setName("");
    setDescription("");
    setStatus("待办");
    setPriority("中");
    onFetch();
  };
  
    return(
        <>
                <Card className="mb-6 border-0 shadow-lg rounded-2xl bg-white">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-semibold text-gray-800">添加新任务</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Input
              placeholder='任务名称'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 min-w-[150px]"
              size="large"
            />
            <Input
              placeholder='任务描述（可选）'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 min-w-[150px]"
              size="large"
            />
            <Select 
              defaultValue="待办" 
              options={[
                { value: '待办', label: "待办" },
                { value: '已完成', label: "已完成" },
              ]}
              value={status}
              onChange={(value) => setStatus(value)}
              size="large"
              className="w-28"
            />
            <Select 
              defaultValue="中" 
              options={[
                { value: '高', label: "高" },
                { value: '中', label: "中" },
                { value: '低', label: "低" },
              ]}
              value={priority}
              onChange={(value) => setPriority(value)}
              size="large"
              className="w-28"
            />
            <Button 
              type="primary" 
              onClick={()=>handleAddTask()}
              size="large"
              className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-md hover:shadow-lg transition-all"
              disabled={!name}
            >
              添加任务
            </Button>
          </div>
        </Card>
        </>
    )
}