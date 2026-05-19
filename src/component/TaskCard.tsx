import { Card, Checkbox, Space ,Button,Tag} from "antd";
import type { Task } from "@/api/task"
import { getStatusConfig, getPriorityConfig } from "@/utils/config"
import { formatDate } from "@/utils/formDate"
interface TaskCardProps{
  task:Task;
  onAdd:(task:Task)=>void;
  onDelete:(id:number)=>void;
}
export default function TaskCard({task,onAdd,onDelete}:TaskCardProps){
     const statusConfig = getStatusConfig(task.status);
     const priorityConfig = getPriorityConfig(task.priority);
     const isCompleted = task.status === "已完成";
    return(
        <Card 
                  key={task.id} 
                  className={`border-0 shadow-md hover:shadow-lg transition-all duration-300 rounded-2xl ${isCompleted ? 'bg-gray-50' : 'bg-white'}`}
                >
                  <div className="flex items-start gap-4">
                    {/* 复选框 */}
                    <Checkbox 
                      checked={isCompleted}
                      onChange={() => onAdd(task)}
                      className="mt-1"
                    >
                      {statusConfig.icon}
                    </Checkbox>
                    
                    {/* 任务内容 */}
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-semibold ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'} mb-1`}>
                        {task.name}
                      </h4>
                      {task.description && (
                        <p className={`text-sm ${isCompleted ? 'text-gray-300' : 'text-gray-500'} mb-2`}>
                          {task.description}
                        </p>
                      )}
                      <Space size="small">
                        <Tag color={statusConfig.color} className="text-xs">
                          {statusConfig.label}
                        </Tag>
                        <Tag className={`text-xs ${priorityConfig.bgColor} text-gray-600 border-0`}>
                          {priorityConfig.text}
                        </Tag>
                        <span className="text-xs text-gray-400">
                          {formatDate(task.created_at)}
                        </span>
                      </Space>
                    </div>
                    
                    {/* 删除按钮 */}
                    <Button 
                      type="text" 
                      danger 
                      onClick={() => onDelete(task.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                </Card>
    )
}