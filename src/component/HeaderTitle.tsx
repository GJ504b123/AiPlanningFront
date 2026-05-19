import { ToolOutlined,CiCircleOutlined } from '@ant-design/icons';

export default function HeaderTitle({pendingCount}: {pendingCount: number}){
    return(
        <>
                <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <ToolOutlined className="text-white text-xl" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              任务管理系统
            </h1>
          </div>
          <p className="text-gray-500">高效管理你的学习与工作任务</p>
          {pendingCount > 0 && (
            <div className="mt-3 inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-medium">
              <CiCircleOutlined className="text-orange-500" />
              {pendingCount} 个待办任务
            </div>
          )}
        </div>
        </>
    )
}