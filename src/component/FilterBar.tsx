import { Card, Select } from "antd";
import { useState } from "react";
import { api } from "@/api/api";
import type { Task } from "@/api/task";



interface FilterBarProps{
    tasks:Task[],
    setTasks:(tasks:Task[]) => void,

}

export default function FilterBar({tasks,setTasks}:FilterBarProps){
  const [filterStatus, setFilterStatus] = useState("全部");
  const [filterPriority, setFilterPriority] = useState("全部");
  const fetchTaskByStatus = async (status: string) => {
  const res = status === "全部" 
      ? await api.get("/tasks") 
      : await api.get(`/tasks/status/${status}`);
    setTasks(res.data);
  };

  const fetchTaskByPriority = async (priority: string) => {
    const res = priority === "全部" 
      ? await api.get("/tasks") 
      : await api.get(`/tasks/priority/${priority}`);
    setTasks(res.data);
  };
    return(
        <>
         <Card className="mb-6 border-0 shadow-lg rounded-2xl bg-white">
          <div className="flex items-center gap-3">
            <span className="text-gray-600 font-medium">筛选：</span>
            <Select 
              defaultValue="全部" 
              options={[
                { value: '全部', label: "全部状态" },
                { value: '待办', label: "待办" },
                { value: '已完成', label: "已完成" },
              ]}
              value={filterStatus}
              onChange={(value) => { setFilterStatus(value); fetchTaskByStatus(value); }}
              className="w-32"
            />
            <Select 
              defaultValue="全部" 
              options={[
                { value: '全部', label: "全部优先级" },
                { value: '高', label: "高优先级" },
                { value: '中', label: "中优先级" },
                { value: '低', label: "低优先级" },
              ]}
              value={filterPriority}
              onChange={(value) => { setFilterPriority(value); fetchTaskByPriority(value); }}
              className="w-32"
            />
            <div className="flex-1" />
            <span className="text-gray-400 text-sm">共 {tasks.length} 个任务</span>
          </div>
        </Card>
        </>
    )
}
