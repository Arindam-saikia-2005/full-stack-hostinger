import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // server:{ //It is only applicable in development not in production side
  //   proxy:{
  //     "/api":{
  //       target:"http://localhost:4000",
  //       changeOrigin:true,
  //       secure:false
  //     }
  //   }
  // }
})
