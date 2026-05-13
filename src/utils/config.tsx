import { CheckCircleOutlined, CiCircleOutlined } from '@ant-design/icons';  
export  const getStatusConfig = (status: string) => {
    return status === "已完成" 
      ? { color: 'green', label: '已完成', icon: <CheckCircleOutlined className="text-green-500" /> }
      : { color: 'orange', label: '待办', icon: <CiCircleOutlined className="text-orange-400" /> };
  };

export  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case '高': return { color: 'red', bgColor: 'bg-red-50', text: '高优先级' };
      case '中': return { color: 'orange', bgColor: 'bg-orange-50', text: '中优先级' };
      case '低': return { color: 'green', bgColor: 'bg-green-50', text: '低优先级' };
      default: return { color: 'gray', bgColor: 'bg-gray-50', text: priority };
    }
  };