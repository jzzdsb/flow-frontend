
import { useClipboard } from '@vueuse/core'
import { unref } from 'vue'
import { useMessage } from '../web/useMessage'
import { useI18n } from "@/locales/setupI18n";



const { $t } = useI18n();

export default function () {
  const message = useMessage() // 消息弹窗
  const copy = async (text: string) => {
    if (navigator.clipboard) {
      const { copy, copied, isSupported } = useClipboard({ source: text })
      if (!isSupported) {
        message.error($t('commons.copyError'))
        return
      }
      await copy()
      if (unref(copied)) {
        message.success($t('commons.copySuccess'))
      }
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      message.success($t('commons.copySuccess'));
    }
  }
  return { copyText: copy }
}