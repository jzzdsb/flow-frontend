### 国际化说明规范

- 重构 i18n 国际化规范写法，支持多模块多目录的写法，删除原有框架的 i18n 写法
- 所有公共文字内容放到 `src/locales/lang` 文件夹中对应的目录中
- 语言文件会自动按目录格式的生成多层级数据 如文件：`src/locales/lang/mall/activebackground.json` 文件的使用方式为： `$t(mall.activebackground.xxx)`

### 目录结构

简体中文目录结构

```
├── src
│   ├── locales
│   │   ├── lang
│   │   │   ├── zh-CN.ts  # 所有简体中文的文字引入的 ts 文件
│   │   │   ├── zh-CN     # 简体中文文字存放的目录 json 格式方便直接 i18n-ally 插件直接修改
│   │   │      ├── commons.json  # 常用文字的 json 文件
│   │   │      ├── menu.json    # 菜单文字的 json 文件
│   │   │      ├── mall         # 商城模块的目录
│   │   │      │   ├── activebackground.json  # 商城活动背景的 json 文件
```

### 项目开发国际化文字显示

如果你使用的 vscode 开发工具，则推荐安装 [I18n-ally](https://marketplace.visualstudio.com/items?itemName=Lokalise.i18n-ally) 这个插件

#### I18n-ally 插件

安装了该插件后，你的代码内可以实时看到对应的语言内容

- 还可以使用 i18n_tool 插件, 该插件可一键提取文件的中文内容提升工作效率

### 如何使用

引入项目自带的 `useI18n` **注意不要引入 vue-i18n 的 useI18n**, 如下:

```ts
import { useI18n } from "@/locales/setupI18n";

const { $t } = useI18n();

const title = $t("commons.title");
```

### 新增语言

1. 首先新增项目的语言文件

    目前项目自带的语言只有 `zh-CN` 和 `en` 两种,其他新语言在 `src/locales/lang/` 下新增相应的语言目录及语言文件并引入即可

2. 然后新增第三方库的翻译

    目前项目中需要引入 avue 和 dayjs 对应的语言包 (avue只有 zh 和 en ,其他的语言包需要自行重新定义即可)

### 菜单数据国际化说明
菜单数据是动态的,目前系统只按照菜单的中文翻译了对应的语言,如果修改了菜单文字,那么翻译文件也需要修改
- 首先在语言文件 `menus.json` 文件中使用后台返回的菜单数据的 `label` 属性固定为国际化的key
- 然后在 `router/utils.ts` 中使用代码: `item.meta.title = $t(`menus.${item.label}`);` 拼接菜单的 title, 使 `$t` 函数可以识别并正常显.
- 示例: 拼接后的数据为: `menus.首页` , 经过 `$t(menus.首页)` 函数处理后, 会自动从 `menus.json` 文件中读取对应的值 `首页`
- **注意: 如果菜单的 `label` 属性值修改了, 需要修改 `menus.json` 文件中对应的值**
- menus.json 文件格式:

```json
// 中文json:
{
"首页": "首页",
}
// 英文json:
{
"首页": "Home",
}
```
