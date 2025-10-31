# JooLun Pro UI

###  项目规范
1. [提交备注：gitmoji](./gitmoji.md)
2. [开发规范](http://111.124.76.61:8087/JAVA%E5%BC%80%E5%8F%91%E8%A7%84%E8%8C%83/)
3. [项目规范](http://111.124.76.61:8087/%E4%BA%91%E4%B8%8A%E8%B4%B5%E5%B7%9E%E9%A1%B9%E7%9B%AE%E8%A7%84%E8%8C%83/)

### 注意

后台管理 WEB 端 页面, 快速运行说明文档

- 系统使用了MIT开源后台模板脚手架 [pure-admin](https://yiming_chang.gitee.io/pure-admin-doc/pages/introduction/) + [Avue3](https://avuejs.com/), 所以开发时候需要先了解下这两个框架,并且开发时多参考这两个文档的说明,建议收藏这些文档 ([pure-admin-doc文档源码地址](https://gitee.com/yiming_chang/pure-admin-doc?skip_mobile=true))
- 技术栈: Vue3、Vite、[Element-Plus](<[https://](https://element-plus.org/zh-CN/component/overview.html)https://>)、TypeScript、Pinia、[Tailwindcss](<[https://](https://www.tailwindcss.cn/docs/installation)https://>)、 [Avue3](https://avuejs.com)、Vue-I18n、echarts
- 一般来说开发时功能点的 vue页面、api接口、avue的crud配置、国际化json等都会使用代码生成器自动生成,然后根据实际功能修改即可

### 运行前准备

- 开发工具准备

  > 使用 VS Code 开发 (如果习惯 Webstorm 开发, `.vscode` 配置文件中有 Webstorm 的相关插件,可以都安装后过渡到 VS Code,因为目前 Webstorm 国际化不友好 所以还是建议使用 VS Code 开发)

- 开发环境准备
  版本要求:建议使用最新稳定版本

  建议和joolun-pro-uioolun 的开发时版本一致(不要随意升级avue等其他第三方库的版本,避免其他未知错误)

  ```json
  "node": "^22.12.0",
  "npm": "^8.19.4",
  "pnpm": "^9.0.5"
  ```

- 安装node
  前往官方官网下载安装或者命令安装都可,注意版本要求

  - Node官网 [https://nodejs.org/en/download](https://nodejs.org/en/download)
  - Node中文官网 [https://www.nodejs.com.cn/](https://www.nodejs.com.cn/)

  命令安装

  ```shell
  # 先安装nvm,使用下面命令
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  # 或者使用下面命令
  wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
  # 安装指定node ^18.18.0 || ^20.9.0 || >=22.0.0
  nvm install 22.12.0
  ```

- 安装pnpm (如果不习惯 pnpm ,也可直接使用 npm),注意版本要求
  如果您还没安装 pnpm，请执行下面命令进行安装（mac 用户遇到安装报错请在命令前加上 sudo）

  安装pnpm:

  ```shell
  npm install -g pnpm
  ```

- 安装package.json依赖,方法1:

  ```shell
  pnpm i
  ```

- 安装package.json依赖,方法2:

  ```shell
  pnpm install --registry=https://registry.npmmirror.com
  ```

  或者

  ```shell
  pnpm install --registry=https://registry.npmmirror.com --ignore-scripts
  ```

### 启动项目

#### 修改连接地址和配置

- 修改 `vite.config.ts` 文件中的连接地址 `url` 与后台服务一致
- 可能需要修改: 如果登录不上请查看是否修改 `/src/config/env.ts` 文件中的前端密钥 `securityKey` 配置与后台一致

#### 运行项目

- 在项目目录下运行下面的启动命令

  ```shell
  pnpm dev
  ```

  运行成功后会显示启动地址,表示启动成功

- 打包项目

  ```shell
  pnpm report
  ```

  或者

  ```shell
  pnpm build
  ```

## 项目目录结构说明

因为使用的是[pure-admin](https://yiming_chang.gitee.io/pure-admin-doc/pages/introduction/)后台模板,所以目录结构可参考[pure-admin](https://yiming_chang.gitee.io/pure-admin-doc/pages/introduction/)文档

- 有些文件是框架自带的,如果没有说明到请自行查看文档,下面为主要目录说明:

```shell
├── .husky  # 代码提交前校验配置文件
├── .vscode  # IDE 工具推荐配置文件
│   │   ├── extensions.json  # 一键安装平台推荐的 vscode 插件
│   │   ├── settings.json  # 设置扩展程序或 vscode 编辑器的一些属性
│   │   ├── vue3.0.code-snippets  # vue3.0 代码片段
│   │   └── vue3.2.code-snippets  # vue3.2 代码片段
├── build  # 构建工具
│   │   ├── cdn.ts  # 打包时采用 cdn 模式
│   │   ├── compress.ts  # 打包时启用 gzip 压缩或 brotli 压缩
│   │   ├── info.ts  # 输出打包信息（大小、用时）
│   │   ├── optimize.ts  # vite 依赖预构建配置项
│   │   ├── plugins.ts  # vite 相关插件存放处
│   │   ├── utils.ts  # 导出环境变量、跨域代理函数
├── mock  # mock 模拟后台数据
│   │   ├── asyncRoutes.ts  # 模拟后台返回动态路由
│   │   ├── ...
├── node_modules  # 模块依赖
├── public  # 静态资源
│   │   ├── cdn  # 静态js库
│   │   ├── img  # 图片
│   │   ├── static  # 装修页面用的图片保存目录, 该目录路径和移动端路径保持一致
│   │   ├── view  # html文件, 微信授权时的中转页面
│   │   ├── AppVersion.json  # 商户App更新拉取的版本信息数据
│   │   ├── AppVersionMall.json  # 商城App更新拉取的版本信息数据
│   │   ├── favicon.ico  # favicon
│   │   ├── logo.svg  # logo
│   │   ├── platform-config.json  # 全局配置文件（打包后修改也可生效）
│   │   ├── template-batch-goods.xlsx  # 批量导入商品模板
├── src
│   ├── api  # 接口请求统一管理
│   ├── assets  # 字体、图片等静态资源
│   ├── components  # 自定义组件(该目录下的组件会自动全局注册, 页面文件无需手动引入)
│   │   ├── amount-text  # 金额文字组件
│   │   ├── app-page-select  # 商城端页面选择组件
│   │   ├── basic-container  # 基本容器
│   │   ├── code-phone  # 输入手机号并发送验证码
│   │   ├── editor  # 富文本编辑器
│   │   ├── error-page  # 错误页面
│   │   ├── goods  # 商品相关
│   │   ├── iframe  # 内联框架
│   │   ├── mall-user  # 商城用户
│   │   ├── material  # 素材: 图片/视频
│   │   ├── pay  # 付款组件
│   │   ├── re-icon  # pure-admin的图标显示组件
│   │   ├── re-segmented  # pure-admin的重新分割组件
│   │   ├── re-text  # pure-admin的文本组件
│   │   ├── shop  # 店铺相关
│   │   ├── sku  # 商品SKU
│   │   ├── wx-ma-media  # 微信小程序媒体上传组件,注意接口是否支持
│   │   ├── wx-ma-qrcode-down  # 微信小程序二维码下载
│   │   ├── wx-material-select  # 微信公众号素材选择
│   │   ├── wx-menu  # 微信公众号菜单
│   │   ├── wx-msg  # 微信公众号消息
│   │   ├── wx-news  # 微信公众号文章
│   │   ├── wx-reply  # 微信公众号回复
│   │   ├── wx-video-play  # 微信公众号视频播放
│   │   └── wx-voice-play  # 微信公众号语音播放
│   ├── config  # 平台全局配置
│   ├── const  # 常量
│   │   ├── crud  # avue 的 crud 配置
│   │   ├── clientType  # 商城端类型
│   │   └── errorCode  # 错误码
│   ├── directives  # 自定义指令
│   │   ├── copy  # 复制
│   │   ├── elResizeDetector  # 监听容器改变指令
│   │   ├── optimize  # 防抖（v-optimize或v-optimize:debounce）、节流（v-optimize:throttle）指令
│   │   ├── ripple  #  涟漪效果
│   ├── layout  # 主要页面布局,包括登录页面、菜单布局、主布局
│   │   ├── components  # 页面布局组件
│   │   ├── error  # 错误页面
│   │   ├── hooks  # 公共方法相关
│   │   ├── login  # 登录页面
│   │   ├── theme  # 主题
│   │   ├── frameView.vue  # 菜单中如果有地址是http时 显示的页面
│   │   ├── index.vue  # 主体布局
│   │   └── redirect.vue  # 跳转页面
│   ├── locales  # 国际化语言相关
│   ├── plugins  # 处理一些库或插件，导出更方便的 api
│   │   ├── echarts  # echarts
│   ├── router  # 路由配置
│   ├── store  # pinia 状态管理(包括当前的 用户信息、租户信息、权限)
│   ├── style  # 全局样式(原有pure-admin框架的样式都没有改动,jl只新增了scss文件然后进行了覆盖css操作)
│   │   ├── dark.scss  # 暗黑模式样式适配文件
│   │   ├── element-plus.scss  # 全局覆盖 element-plus 样式文件
│   │   ├── reset.scss  # 全局重置样式文件
│   │   ├── sidebar.scss  # layout 布局样式文件
│   │   ├── tailwind.css  # tailwindcss 自定义样式配置文件
│   │   ├── ...
│   │   ├── joolun.scss  # jl: 自定义的样式文件
│   │   ├── avue.scss  # jl: 覆盖avue 某些样式文件
│   │   ├── sidebarpro.scss  # jl: 覆盖 sidebar 某些样式文件
│   ├── utils  # 全局工具方法
│   │   ├── http  # 封装 axios 文件
│   │   ├── progress  # 封装 nprogress
│   │   └── auth.ts  # 处理用户信息和 token 相关
│   │   └── chinaArea.ts  # 汉字转区域码
│   │   └── globalPolyfills.ts  # 解决项目可能因为安装某个依赖出现 `global is not defined` 报错
│   │   └── message.ts  # 消息提示函数
│   │   ├── mitt.ts  # 触发公共事件，类似 EventBus
│   │   ├── print.ts  # 打印函数
│   │   ├── propTypes.ts  # 二次封装 vue 的 propTypes
│   │   ├── responsive.ts  # 全局响应式 storage 配置
│   │   ├── sso.ts  # 前端单点登录逻辑处理
│   │   ├── tree.ts  # 树结构相关处理函数
│   │   ├── util.ts  # jl 工具类(加密、判断当前页面是否是平台系统页面、哪些页面的接口不需要传token等)
│   ├── views  # 存放编写业务代码页面(菜单划分与目录模块没有强关联)
│   │   ├── gen  # 代码生成器
│   │   ├── mall  # 商城模块
│   │   ├── pay  # 支付配置模块
│   │   ├── upms  # 系统和平台模块
│   │   ├── welcome  # 首页
│   │   ├── wxcomponent  # 微信第三方平台配置
│   │   ├── wxmp  # 微信公众号模块
│   │   ├── wxma  # 微信小程序模块
│   ├── App.vue  # 入口页面
│   ├── main.ts  # 入口文件
├── types  # 全局 TS 类型配置
│   │   ├── auto-components.d.ts  # 自动引入 src/components 目录下的组件类型声明文件
│   │   ├── global.d.ts  # 全局类型声明文件
│   │   ├── index.d.ts  # 全局类型声明文件
│   │   ├── index.ts  # 全局类型声明文件
│   │   ├── shims-tsx.d.ts  # 该文件是为了给 .tsx 文件提供类型支持，在编写时能正确识别语法
│   │   └── shims-vue.d.ts  # .vue、.scss 文件不是常规的文件类型，typescript 无法识别，所以我们需要通过下图的代码告诉 typescript 这些文件的类型，防止类型报错
├── .editorconfig  # 编辑器读取文件格式及样式定义配置 https://editorconfig.org/
├── .env  # 全局环境变量配置（当 .env 文件与 .env.development、.env.production、.env.staging 这三个文件之一存在相同的配置 key 时，.env 优先级更低）
├── .env.development  # 开发环境变量配置
├── .env.production  # 生产环境变量配置
├── .env.staging  # 预发布环境变量配置
├── .eslintignore  # eslint 语法检查忽略文件
├── .eslintrc.js  # eslint 语法检查配置
├── .gitignore  # git 提交忽略文件
├── .gitpod.yml  # gitpod 部署配置
├── .markdownlint.json  # markdown 格式检查配置
├── .npmrc  # npm 配置文件
├── .prettierrc.js  # prettier 插件配置
├── .stylelintignore  # stylelint 插件检查忽略文件
├── commitlint.config.js  # git 提交前检查配置
├── index.html  # html 主入口
├── package.json  # 依赖包管理以及命令配置
├── pnpm-lock.yaml  # 依赖包版本锁定文件
├── postcss.config.js  # postcss 插件配置
├── README.md  # 项目说明
├── stylelint.config.js  # stylelint 配置
├── tailwind.config.js  # tailwindcss 配置
├── tsconfig.json  # typescript 配置
└── vite.config.ts  # vite 配置
```

**Pull Request:**

1. Fork 代码!
2. 创建自己的分支: `git checkout -b feat/xxxx`
3. 提交您的修改: `git commit -am 'feat(function): add xxxxx'`
4. 推送您的分支: `git push origin feat/xxxx`
5. 提交`pull request`

## `Git` 贡献提交规范

- 参考 [vue](https://github.com/vuejs/vue/blob/dev/.github/COMMIT_CONVENTION.md) 规范 ([Angular](https://github.com/conventional-changelog/conventional-changelog/tree/master/packages/conventional-changelog-angular))

  - `feat` 增加新功能
  - `fix` 修复问题/BUG
  - `style` 代码风格相关无影响运行结果的
  - `perf` 优化/性能提升
  - `refactor` 重构
  - `revert` 撤销修改
  - `test` 测试相关
  - `docs` 文档/注释
  - `chore` 依赖更新/脚手架配置修改等
  - `workflow` 工作流改进
  - `ci` 持续集成
  - `types` 类型定义文件更改
  - `wip` 开发中

## 浏览器支持

本地开发推荐使用 `Chrome 80+` 浏览器

支持现代浏览器, 不支持 `IE`

## `package.json` 文件的 `scripts` 命令的解释

1. **`dev`:**

   - 启动开发服务器，使用 Vite 作为构建工具。
   - `NODE_OPTIONS=--max-old-space-size=4096`：设置 Node.js 的最大内存使用限制为 4096 MB，以防止内存不足问题。

2. **`serve`:**

   - 运行 `pnpm dev` 命令，等同于运行 `dev` 脚本。

3. **`build`:**

   - 构建生产版本。
   - `rimraf dist`：删除 `dist` 目录（用于清理上一次的构建输出）。
   - `NODE_OPTIONS=--max-old-space-size=8192`：设置 Node.js 的最大内存使用限制为 8192 MB。
   - `vite build`：使用 Vite 进行构建。

4. **`build:staging`:**

   - 构建 staging 环境的版本。
   - `rimraf dist`：删除 `dist` 目录。
   - `vite build --mode staging`：使用 Vite 进行构建，并指定模式为 `staging`。

5. **`report`:**

   - 构建生产版本，和 `build` 命令类似，但没有设置内存限制。

6. **`preview`:**

   - 启动 Vite 的预览服务器，用于预览构建后的应用。

7. **`preview:build`:**

   - 先运行 `build` 命令进行构建，然后启动 Vite 的预览服务器。

8. **`typecheck`:**

   - 进行类型检查。
   - `tsc --noEmit`：运行 TypeScript 编译器进行类型检查，但不生成输出文件。
   - `vue-tsc --noEmit --skipLibCheck`：运行 Vue 的 TypeScript 编译器进行类型检查，但不生成输出文件，并跳过库文件检查。

9. **`svgo`:**

   - 使用 SVGO 优化项目中的 SVG 文件。
   - `svgo -f . -r`：对当前目录及其子目录中的 SVG 文件进行递归优化。

10. **`clean:cache`:**

    - 清理缓存和依赖。
    - `rimraf .eslintcache`：删除 ESLint 缓存文件。
    - `rimraf pnpm-lock.yaml`：删除 `pnpm-lock.yaml` 文件。
    - `rimraf node_modules`：删除 `node_modules` 目录。
    - `pnpm store prune`：清理 pnpm 存储。
    - `pnpm install`：重新安装依赖。

11. **`lint:eslint`:**

    - 使用 ESLint 进行代码检查和修复。
    - `eslint --cache --max-warnings 0 "{src,mock,build}/**/*.{vue,js,ts,tsx}" --fix`：对 `src`、`mock`、`build` 目录及其子目录中的 `.vue`、`.js`、`.ts`、`.tsx` 文件进行检查和自动修复。

12. **`lint:prettier`:**

    - 使用 Prettier 格式化代码。
    - `prettier --write "src/**/*.{js,ts,json,tsx,css,scss,vue,html,md}"`：对 `src` 目录及其子目录中的 `.js`、`.ts`、`.json`、`.tsx`、`.css`、`.scss`、`.vue`、`.html`、`.md` 文件进行格式化。

13. **`lint:stylelint`:**

    - 使用 Stylelint 进行样式检查和修复。
    - `stylelint --cache --fix "**/*.{html,vue,css,scss}" --cache-location node_modules/.cache/stylelint/`：对项目中的 `.html`、`.vue`、`.css`、`.scss` 文件进行检查和自动修复。

14. **`lint`:**

    - 依次运行 `lint:eslint`、`lint:prettier` 和 `lint:stylelint` 命令，进行全面的代码检查和格式化。

15. **`prepare`:**

    - Husky 准备脚本，用于设置 Git 钩子。

16. **`preinstall`:**

    - 确保项目只能使用 `pnpm` 进行包管理。
    - `npx only-allow pnpm`：如果用户尝试使用 `npm` 或 `yarn` 安装依赖，将会提示错误。
