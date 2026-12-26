const express = require('express')
const cors = require('cors')
const config = require('./peizhi/config')
const routes = require('./luyou/api')
const teacherRoutes = require('./luyou/teacher')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => res.json({
  name: '自贸港进口冷链榴莲溯源存证系统',
  mode: config.chainMode,
  endpoints: [
    '/api/jiankang', '/api/jiedian/zhuangtai', '/api/jiedian/tongbu/:juese',
    '/api/jiedian/qukuai', '/api/shangpin', '/api/suyuan/shijian',
    '/api/health', '/api/roles', '/api/batches', '/api/events'
  ]
}))

// 老师模板要求的拼音接口（4000 端口）
app.use('/api', teacherRoutes)
// 系统原有接口（保持兼容，前端继续使用）
app.use('/api', routes)

// 统一错误处理
app.use((err, req, res, next) => {
  console.error('[error]', err.message)
  res.status(err.status || 500).json({ error: err.message || '服务器内部错误' })
})

// 老师要求默认 4000 端口；PORT 环境变量仅用于本地并行验证，正常运行时无需设置
const fuwuDuankou = Number(process.env.PORT) || 4000
app.listen(fuwuDuankou, () => {
  console.log('后端已启动（老师接口）：http://127.0.0.1:' + fuwuDuankou + '/api')
  console.log(`链模式：${config.chainMode}`)
})
