import { genMessage } from "../util";
import enLocaleAvue from "@smallwei/avue/lib/locale/lang/en";
const modules = import.meta.glob("./en/**/*.json", { eager: true });
// console.log(enLocaleAvue);

export default {
  message: {
    ...enLocaleAvue,
    ...genMessage(modules as Recordable<Recordable>, "en")
  }
};
