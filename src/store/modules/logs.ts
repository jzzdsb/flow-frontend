import { defineStore } from "pinia";
import { storageLocal } from "@pureadmin/utils";
import { logsList } from "./types";
import { sendLogs as sendLogsApi } from "@/api/upms/log";

export const useLogsStore = defineStore({
  id: "pure-logs",
  state: () => {
    return {
      logsList: storageLocal().getItem<Array<logsList>>("logsList") ?? []
    };
  },
  actions: {
    addLogs({ type, message, stack, info }) {
      this.logsList.push(
        Object.assign(
          {
            url: window.location.href,
            time: dateFormat(new Date())
          },
          {
            type,
            message,
            stack,
            info: info.toString()
          }
        )
      );
      try {
        storageLocal().setItem("logsList", this.logsList);
      } catch (e) {
        // 清除缓存,重新添加
        this.clearLogs();
        storageLocal().setItem("logsList", this.logsList);
      }
    },
    clearLogs() {
      this.logsList = [];
      storageLocal().removeItem("logsList");
    },
    sendLogs() {
      return new Promise((resolve, reject) => {
        sendLogsApi(this.logsList)
          .then(() => {
            this.clearLogs();
            resolve("");
          })
          .catch(error => {
            reject(error);
          });
      });
    }
  }
});

/**
 * 日期格式化
 */
function dateFormat(date) {
  let format = "YYYY-MM-DD hh:mm:ss";
  if (date != "Invalid Date") {
    const o = {
      "M+": date.getMonth() + 1, // month
      "d+": date.getDate(), // day
      "h+": date.getHours(), // hour
      "m+": date.getMinutes(), // minute
      "s+": date.getSeconds(), // second
      "q+": Math.floor((date.getMonth() + 3) / 3), // quarter
      S: date.getMilliseconds() // millisecond
    };
    if (/(y+)/.test(format)) {
      format = format.replace(
        RegExp.$1,
        (date.getFullYear() + "").substr(4 - RegExp.$1.length)
      );
    }
    for (const k in o) {
      if (new RegExp("(" + k + ")").test(format)) {
        format = format.replace(
          RegExp.$1,
          RegExp.$1.length == 1
            ? o[k]
            : ("00" + o[k]).substr(("" + o[k]).length)
        );
      }
    }
    return format;
  }
  return "";
}
