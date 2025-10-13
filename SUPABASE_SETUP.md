# Supabase GitHub 认证设置指南

## 1. 创建 Supabase 项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册/登录账号
3. 创建新项目
4. 记录项目 URL 和 API keys

## 2. 配置 GitHub OAuth

### 在 GitHub 上创建 OAuth App

1. 访问 GitHub Settings > Developer settings > OAuth Apps
2. 点击 "New OAuth App"
3. 填写信息：
   - **Application name**: Nano Banana
   - **Homepage URL**: `http://localhost:3001` (开发环境) 或你的生产域名
   - **Authorization callback URL**: `http://localhost:3001/api/auth/callback` (开发环境) 或 `https://yourdomain.com/api/auth/callback`

### 在 Supabase 中配置 GitHub 认证

1. 在 Supabase Dashboard 中，进入 Authentication > Providers
2. 启用 GitHub provider
3. 填入 GitHub OAuth App 的 Client ID 和 Client Secret
4. 设置 Redirect URL: `https://your-project-ref.supabase.co/auth/v1/callback`

## 3. 环境变量配置

在 `.env.local` 文件中添加以下变量：

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# 现有的 OpenRouter API Key
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

## 4. 获取 Supabase Keys

在 Supabase Dashboard 中：
1. 进入 Settings > API
2. 复制以下值：
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** → `SUPABASE_SERVICE_ROLE_KEY`

## 5. 测试认证流程

1. 启动开发服务器：`npm run dev`
2. 访问 `http://localhost:3001`
3. 点击 "Login with GitHub" 按钮
4. 完成 GitHub 授权
5. 验证用户信息显示正确

## 6. 部署注意事项

### 生产环境配置

1. 更新 GitHub OAuth App 的 Authorization callback URL
2. 在 Supabase 中更新 Site URL 和 Redirect URLs
3. 确保环境变量在生产环境中正确设置

### Vercel 部署

在 Vercel 项目设置中添加环境变量：
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENROUTER_API_KEY`

## 7. 安全注意事项

- 不要将 `SUPABASE_SERVICE_ROLE_KEY` 暴露给客户端
- 确保在生产环境中使用 HTTPS
- 定期轮换 API keys
- 监控认证日志和异常活动

## 8. 故障排除

### 常见问题

1. **"Invalid redirect URL"** - 检查 GitHub OAuth App 和 Supabase 中的回调 URL 配置
2. **"Invalid client"** - 验证 GitHub Client ID 和 Secret 是否正确
3. **"Session not found"** - 检查 cookie 设置和域名配置

### 调试技巧

- 检查浏览器开发者工具的 Network 标签
- 查看 Supabase Dashboard 中的 Authentication 日志
- 使用浏览器控制台查看错误信息
