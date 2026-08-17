# DateFlow

> 少一点纠结，多一点见面。

DateFlow 是一个面向两个人的轻量约会计划协作工具。双方可以共同添加候选方案、独立投票、查看自动匹配结果、确认最终计划并完成见面前的待办。

[English](README.en.md)

## 功能

- 无需注册即可创建双人约会
- 6 位邀请码和可分享邀请链接
- 双方共同维护约会灵感池
- 喜欢 / 一般 / 不喜欢三级盲投
- 双方完成前隐藏对方选择
- 自动计算匹配分数并标记 Perfect Match
- 确认约会地点、时间和预算
- 双人待办清单
- HttpOnly 访问令牌、服务端鉴权和输入限制
- 移动端优先的响应式界面

## 技术栈

- Next.js-compatible Vinext App Router
- React 19 + TypeScript
- Tailwind CSS 4
- Drizzle ORM + Cloudflare D1
- Cloudflare Workers / ChatGPT Sites
- Node Test Runner

## 本地开发

```bash
npm install
npm run dev
```

默认地址为 `http://localhost:5173`。首次运行会自动创建本地 D1 环境。

## 数据库

Schema 位于 `db/schema.ts`，迁移位于 `drizzle/`。

修改数据库结构后运行：

```bash
npm run db:generate
```

## 验证

```bash
npm run lint
npm test
npm run build
```

## 部署

本仓库包含 Cloudflare Worker 兼容的部署入口。构建产物位于 `dist/`，其中 `dist/server/index.js` 提供标准 Worker `fetch` 入口。

```bash
npm run build
```

如需迁移至 Supabase + Vercel，可复用 `db/schema.ts` 的关系设计，将 SQLite 类型映射为 PostgreSQL，并用 Supabase Row Level Security 替换当前的参与者令牌校验层。

## 数据安全

- 游客令牌仅以 SHA-256 哈希形式存储
- 原始令牌通过 HttpOnly、Secure、SameSite Cookie 保存
- 每个读写请求均在服务端校验参与者身份
- 邀请码只用于找到计划，不能单独读取私密内容
- 用户文本设置长度限制，数据库查询均通过参数化 ORM 执行
- 仓库不包含 API Key、数据库密码或真实用户数据

生产使用前建议增加：邀请接口限流、审计日志、内容举报、数据导出与删除、对象存储图片扫描。

## 项目结构

```text
app/
  api/                 API 与服务端权限校验
  create/              创建约会
  invite/[code]/       邀请加入
  date/[id]/           灵感、投票、匹配和计划
db/                    Drizzle Schema 与数据库访问
drizzle/               SQL 迁移
lib/                   身份令牌与匹配算法
tests/                 渲染和算法测试
worker/                Worker 部署入口
```

## 路线图

- [x] 创建计划与游客身份
- [x] 邀请加入
- [x] 候选方案
- [x] 双人盲投和匹配排序
- [x] 最终计划与待办
- [ ] 约会回忆与最多 9 张照片
- [ ] 邮箱登录和多设备同步
- [ ] 地图与天气集成
- [ ] 二维码分享
- [ ] Supabase / Vercel 官方适配器
- [ ] Playwright 端到端测试

## 参与贡献

参见 [CONTRIBUTING.md](CONTRIBUTING.md)。请勿在 Issue 中提交邀请码、访问令牌或个人约会信息。

## License

[MIT](LICENSE)
