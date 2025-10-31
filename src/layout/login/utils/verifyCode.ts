import {
  ElMessageBox,
  type FormInstance,
  type FormItemProp
} from "element-plus";
import { clone } from "@pureadmin/utils";
import { h, nextTick, ref } from "vue";
import { message } from "@/utils/message";
import { useI18n } from "@/locales/setupI18n";
const { $t } = useI18n();

import { sendCode } from "@/api/upms/phone";

const isDisabled = ref(false);
const timer = ref(null);
const text = ref("");

export const useVerifyCode = () => {
  const start = async (
    formEl: FormInstance | undefined,
    props: FormItemProp,
    phone?: string,
    time?: number,
    sendType?: number,
    needValid?: boolean
  ) => {
    sendType = sendType || 1;
    time = time || 60;
    needValid = needValid === false ? false : true;
    if (!formEl) return;
    const initTime = clone(time, true);

    if (needValid) {
      await formEl.validateField(props, async isValid => {
        if (isValid) {
          onSend(phone, sendType)
            .then(() => {
              clearInterval(timer.value);
              timer.value = setInterval(() => {
                if (time > 0) {
                  text.value = `${time}`;
                  isDisabled.value = true;
                  time -= 1;
                } else {
                  text.value = "";
                  isDisabled.value = false;
                  clearInterval(timer.value);
                  time = initTime;
                }
              }, 1000);
            })
            .catch(err => {
              console.log(err);
            });
        }
      });
    } else {
      onSend(phone, sendType)
        .then(() => {
          clearInterval(timer.value);
          timer.value = setInterval(() => {
            if (time > 0) {
              text.value = `${time}`;
              isDisabled.value = true;
              time -= 1;
            } else {
              text.value = "";
              isDisabled.value = false;
              clearInterval(timer.value);
              time = initTime;
            }
          }, 1000);
        })
        .catch(err => {
          console.log(err);
        });
    }
  };
  // 发送验证码
  const onSend = async (phone, sendType = 1) => {
    return new Promise<void>(async (resolve, reject) => {
      let graphCodeSrc = `${import.meta.env.VITE_PUBLIC_API_PATH}/code?randomStr=${phone}&s=${new Date().getTime()}`;
      ElMessageBox.prompt(
        () =>
          h("img", {
            src: graphCodeSrc,
            style: {
              width: "395px",
              height: "100px",
              cursor: "pointer"
            },
            onClick: e => {
              (e as any).target.src =
                `${import.meta.env.VITE_PUBLIC_API_PATH}/code?randomStr=${phone}&s=${new Date().getTime()}`;
            }
          }),
        "图形验证码",
        {
          confirmButtonText: "发送短信验证码",
          showCancelButton: false,
          center: true,
          confirmButtonClass: "w-full !h-[45px]",
          inputType: "string",
          inputPattern: /\S/,
          inputPlaceholder: "请输入图形验证码",
          inputErrorMessage: "请输入图形验证码",
          beforeClose: async (action, instance, done) => {
            if (action == "confirm") {
              instance.confirmButtonLoading = true;
              const res = await sendCode({
                phone: phone,
                type: sendType,
                graphCode: instance.inputValue
              }).catch(() => {
                end();
                reject();
              });

              nextTick(() => {
                graphCodeSrc = `${import.meta.env.VITE_PUBLIC_API_PATH}/code?randomStr=${phone}&s=${new Date().getTime()}`;
              });
              instance.confirmButtonLoading = false;
              if (res) {
                await message($t("login.sendSuccess"), {
                  type: "success"
                });
                done();
                resolve();
              } else {
                end();
                reject();
              }
            } else {
              done();
            }
          }
        }
      ).catch(e => {
        //取消
        end();
        reject();
      });
    });
  };

  const end = () => {
    text.value = "";
    isDisabled.value = false;
    clearInterval(timer.value);
  };

  return {
    isDisabled,
    timer,
    text,
    start,
    end
  };
};
