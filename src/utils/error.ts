import { useLogsStore } from "@/store/modules/logs";
/**
 * 错误信息统一处理显示
 * @param app Vue 实例
 */
export function errorHandler(app: any) {
  // app.config.errorHandler = (err: any, vm: any, info: any) => {
  //   useLogsStore().addLogs({
  //     type: "error",
  //     message: err.message,
  //     stack: err.stack,
  //     info
  //   });
  //   // 开发环境下打印错误信息
  //   if (process.env.NODE_ENV === "development") {
  //     console.group(">>>>>> 错误信息 >>>>>>");
  //     console.error(info);
  //     console.groupEnd();
  //     console.group(">>>>>> Vue 实例 >>>>>>");
  //     console.error(vm);
  //     console.groupEnd();
  //     console.group(">>>>>> Error >>>>>>");
  //     console.error(err);
  //     console.groupEnd();
  //   }
  // };
}
