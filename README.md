# era 社区技术网站 · Vite 组件与路由版

这是根目录 Vue 网站的独立副本，保留首页动画、个人介绍、功能列表、商城、登录、注册和用户中心。账号、收藏和模拟订单由 Pinia 管理，使用独立的浏览器存储键，不与原版共享。

## 运行

使用 Node.js `^20.19.0` 或 `>=22.12.0`，在 `community-vite/` 目录执行：

```bash
pnpm install
pnpm dev
```

开发地址默认是 `http://127.0.0.1:5174/`。`pnpm build` 构建到当前目录的 `dist/`，`pnpm preview` 预览构建结果。运行 `pnpm build:local` 可生成可双击打开的 `本地预览.html`。

## 组件与路由

- [App.vue](src/App.vue) 组合页头、面包屑、页脚和 `RouterView`。公共组件位于 [src/components/](src/components/)，功能列表与商城共用筛选栏。
- [src/router/routes.js](src/router/routes.js) 定义命名路由、标题和导航图标，页面位于 [src/views/](src/views/)。使用 Hash 地址，例如 `#/features` 和 `#/shop`。
- [src/router/index.js](src/router/index.js) 处理访问权限。未登录访问 `#/user` 会先进入登录页，登录后返回目标页面。未知地址显示 404 页面。
