# Hozuki Element

一款基于 Vue 3 + TypeScript 开发的轻量级 UI 组件库


## 核心特性

- 基于 Vue 3 Composition API + Setup Script 开发，完整 TypeScript 类型提示
- 复刻 Element Plus 核心 API 设计，降低学习与迁移成本
- 轻量级实现：无冗余依赖，打包体积小
- 支持 ES Module / UMD 双格式打包，适配不同项目环境
- 内置通用 Hooks（useClickOutside/useEventListener/useZIndex），抽离复用逻辑
- 组件功能完整：支持表单校验、函数式消息提示、键盘导航、自定义模板等核心能力

## 📋 已实现组件

| 组件名        | 核心功能                                                                      |
| ------------- | ----------------------------------------------------------------------------- |
| Button        | 支持类型（primary/success/danger）、尺寸、禁用、加载状态、图标、圆角/圆形样式 |
| Icon          | 基于 Font Awesome 封装，支持自定义颜色、属性透传                              |
| Input         | 支持文本/密码/文本域、清空、密码可见切换、前后缀插槽、表单联动校验            |
| Switch        | 支持自定义激活/非激活值、禁用状态、文本显示、键盘回车切换                     |
| Select        | 支持本地/远程搜索、键盘导航（上下键/回车/ESC）、无数据提示、加载状态          |
| Tooltip       | 支持 hover/click 触发、多方向展示、延迟显示/隐藏、手动控制显隐                |
| Message       | 函数式调用（success/error/info）、自动关闭、鼠标悬停暂停、ESC 关闭、层级管理  |
| Collapse      | 支持手风琴模式、面板展开/收起动画、禁用状态、自定义标题                       |
| Dropdown      | 基于 Tooltip 封装，支持菜单选择、点击项自动隐藏、禁用菜单项                   |
| Form/FormItem | 基于 async-validator 实现表单校验、联动校验、错误提示、重置/清空校验状态      |

## 安装

```bash
# npm
npm install hozuki-element

# yarn
yarn add hozuki-element

# pnpm
pnpm add hozuki-element
```
