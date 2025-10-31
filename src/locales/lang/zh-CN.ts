import { genMessage } from "../util";
import zhLocaleAvue from "@smallwei/avue/lib/locale/lang/zh";
const modules = import.meta.glob("./zh-CN/**/*.json", { eager: true });
export default {
  message: {
    ...zhLocaleAvue,
    ...genMessage(modules as Recordable<Recordable>, "zh-CN")
  }
};
