import { useEffect, useState } from "react";
import {  Card,  } from "antd";
import {   ToolOutlined } from '@ant-design/icons';
import AiPlan from "@/component/AiPlan";
// import { getStatusConfig, getPriorityConfig } from "@/utils/config";
import TaskCard from "@/component/TaskCard";



import type { Task } from "@/api/task";
// 不加 type → 导入的是“值”（变量、函数、类等）
// 加 type → 导入的是“类型”（接口、类型别名、枚举类型等）
import type { PlanItem } from "@/api/aiPlanning";
import { api } from "@/api/api";

import HeaderTitle from "@/component/HeaderTitle";
import FilterBar from "@/component/FilterBar";
import AddTaskArea from "./component/AddTaskArea";






export default function TaskList() {

      const [tasks, setTasks] = useState<Task[]>([]);

const handleAddTask = async (newTask: { name: string; description: string; status: string; priority: string }) => {
  if (!newTask.name) return;
  const res = await api.post("/tasks", newTask);
  setTasks(prev => [...prev, res.data]);  // 直接添加新任务到列表
};
  const fetchTaskByStatus = async (status: string) => {
  const res = status === "全部" 
      ? await api.get("/tasks") 
      : await api.get(`/tasks/status/${status}`);
    setTasks(res.data);
  };

  const handleAddPlanToTasks = async (plans: PlanItem[]) => {
    for (const plan of plans) {
      await api.post("/tasks", {
        name: plan.name,
        description: plan.description,
        status: "待办",
        priority: plan.priority,
      });
    }
    fetchTask();
    alert(`✅ 已成功添加 ${plans.length} 个学习任务！`);
  };

  const fetchTask = async () => {
    try{
    const res = await api.get("/tasks");
       setTasks(res.data||[]);
    }catch(err){
      console.log("获取任务失败",err)
      setTasks([])
    }
 
   
  };

  const fetchTaskByPriority = async (priority: string) => {
    const res = priority === "全部" 
      ? await api.get("/tasks") 
      : await api.get(`/tasks/priority/${priority}`);
    setTasks(res.data);
  };

  const handleDelete = async (id: number) => {
    await api.delete(`/tasks/${id}`);
    fetchTask();
  };

  const updateTask = async (task: Task) => {
    const newStatus = task.status === "已完成" ? "待办" : "已完成";
    await api.put(`/tasks/${task.id}`, { ...task, status: newStatus });
    fetchTask();
  };


console.log(tasks.length)


  useEffect(() => {
    fetchTask();
  }, []);

  const pendingCount = tasks.filter(t => t.status !== "已完成").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <HeaderTitle pendingCount={pendingCount} />



        {/* AI 学习计划生成器 */}
        <AiPlan onPlanGenerated={handleAddPlanToTasks} />

        {/* 添加任务区域 */}
        <AddTaskArea  onAdd={handleAddTask}   />

        {/* 筛选栏 */}
        <FilterBar tasks={tasks} setTasks={setTasks}  onFetchByStatus={fetchTaskByStatus} onFetchByPriority={fetchTaskByPriority} />



        {/* 任务列表 */}
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <Card className="border-0 shadow-lg rounded-2xl bg-white text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ToolOutlined className="text-gray-300 text-3xl" />
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">暂无任务</h3>
              <p className="text-gray-400">添加一个新任务开始你的计划吧！</p>
            </Card>
          ) : (
            tasks.map((task) => {
             
              
              return (
                <TaskCard
                task={task}
                key={task.id}
                onAdd={updateTask}
                onDelete={()=>handleDelete(task.id)}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
