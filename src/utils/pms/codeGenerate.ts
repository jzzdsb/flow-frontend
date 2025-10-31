import dayjs from "dayjs";

interface GenerateCodeOptions {
  prefix?: string; // 编码前缀，默认为 "YSGZ"
  dateFormat?: string; // 日期格式，默认为 "YYYYMMDDHHmmss"
  randomLength?: number; // 随机数位数，默认为 4
}
/**
 * 生成编码
 * @param options 配置选项
 * @returns 生成的编码字符串
 */
export function generateCode(options: GenerateCodeOptions = {}): string {
  // 设置默认值
  const {
    prefix = "YSGZ",
    dateFormat = "YYYYMMDDHHmmss",
    randomLength = 4
  } = options;

  // 使用dayjs格式化当前时间
  const dateStr = dayjs().format(dateFormat);

  // 生成指定位数的随机数
  const max = Math.pow(10, randomLength);
  const randomNum = Math.floor(Math.random() * max)
    .toString()
    .padStart(randomLength, "0");

  // 组合最终编码
  return `${prefix}${dateStr}${randomNum}`;
}
