### 自定义图标使用

#### 说明

> 注意：自定义图标是以是否包含下划线 `_` 进行区分和判断的

### 示例

#### 添加图标到系统中使用

- 从阿里iconfont下载图标时图标名前缀以 `jl_` 开头，并将下载的图标放置在 `src/assets/iconfont-joolun` 目录下
- 在 `main.ts` 中引入 `./assets/iconfont-joolun/iconfont.js` 和 `./assets/iconfont-joolun/iconfont.css`

#### 添加图标到菜单选择图标的选项中

- 在 `src/components/re-icon/data.ts` 中添加图标名称和图标class名称
- 在 `src/components/re-icon/src/IconSelect.vue` 的 `tabsList` 添加`jl_`的名称

#### 如何将阿里iconfont下载图标生成图标class名称

- 使用目录下的 `getname.sh` 脚本生成图标class名称输出到 output.json 文件中，并将生成的名称放置在 `src/components/re-icon/data.ts`
- 在目录下的控制台运行 `sh getname.sh` 打包
- > 注意：生成的 `output.json` 文件中的内容不一定满足 `src/components/re-icon/data.ts` 的格式，需要手动修改
