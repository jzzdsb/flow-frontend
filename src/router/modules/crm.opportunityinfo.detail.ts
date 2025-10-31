/*
 * @Author: vic
 * @Date: 2025-10-29 15:15:33
 * @LastEditors: vic
 * @LastEditTime: 2025-10-29 15:16:56
 * @Description:
 */
// 占位模块：避免 import.meta.glob 在开发时找不到该文件导致 HMR 报错
// 说明：实际独立纯详情路由已在 remaining.ts 中注册为顶级路由以绕过 Layout
export default [] satisfies Array<RouteConfigsTable>;
