import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // 1.引入path模块

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  //2.配置：@指向src目录
  resolve:{
    alias:{
      '@':path.resolve(__dirname,'./src') //3. 得到src下的绝对路径
    }
  }
})
