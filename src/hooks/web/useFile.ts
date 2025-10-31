import { h, ref, render, onUnmounted, nextTick, onMounted } from "vue";
import { ElMessage, ElDialog, ElIcon, ElMessageBox } from "element-plus";
import { FullScreen, ScaleToOriginal } from "@element-plus/icons-vue";
import VueOfficeDocx from "@vue-office/docx/lib/v3/vue-office-docx.mjs";
import "@vue-office/docx/lib/v3/index.css";
import VueOfficeExcel from "@vue-office/excel/lib/v3/vue-office-excel.mjs";
import "@vue-office/excel/lib/v3/index.css";
import VueOfficePdf from "@vue-office/pdf/lib/v3/vue-office-pdf.mjs";
import { http } from "@/utils/http";
import { FILE_CONST } from "@/const/file-const";
// 文件类型映射
const FILE_TYPE_MAP = {
  word: {
    extensions: ["docx"],
    component: VueOfficeDocx,
    style: "width: 100%; height: 96vh;"
  },
  excel: {
    extensions: ["xlsx", "xls"],
    component: VueOfficeExcel,
    style: "width: 100%; height: 94vh;"
  },
  pdf: {
    extensions: ["pdf"],
    component: VueOfficePdf,
    style: "width: 100%; height: 96vh;"
  },
  image: {
    extensions: ["jpg", "jpeg", "png", "gif", "bmp", "webp"],
    component: "img",
    style: "width: 100%; height: 100%;"
  },
  text: {
    extensions: ["txt", "json", "xml", "csv", "log"],
    component: "pre",
    style: "width: 100%; height: 100%;"
  }
};

// 获取文件扩展名
function getFileExtension(fileName: string): string {
  if (!fileName) return "";
  const lastDotIndex = fileName.lastIndexOf(".");
  if (lastDotIndex === -1) return "";
  return fileName.substring(lastDotIndex + 1).toLowerCase();
}

// 获取文件类型
function getFileType(fileName: string): string | null {
  if (!fileName) return null;
  const fileExtension = getFileExtension(fileName);
  for (const [type, config] of Object.entries(FILE_TYPE_MAP)) {
    if (config.extensions.includes(fileExtension)) {
      return type;
    }
  }
  return null;
}

// 检查文件是否支持预览
function canPreview(fileName: string): boolean {
  return getFileType(fileName) !== null;
}

/**
 * 文件接口配置
 */
interface FileOption {
  /** 文件ids */
  ids?: string[];
  /** 文件id */
  id?: string;
  /** 文件名 */
  name?: string;
  /** 文件桶名 */
  systemName: string;
}
export function previewFile() {
  const open = ref(false);
  const title = ref("文件预览");
  const fullscreen = ref(false);
  const type = ref<string | null>(null);
  const fileUrl = ref("");
  const textContent = ref("");
  // 创建容器元素
  let container: HTMLDivElement | null = document.createElement("div");

  const DialogComponent = {
    setup() {
      return {
        open,
        title,
        fullscreen,
        type,
        fileUrl,
        textContent
      };
    },
    render() {
      const currentType = type.value;
      const config = currentType
        ? FILE_TYPE_MAP[currentType as keyof typeof FILE_TYPE_MAP]
        : null;

      return h(
        ElDialog,
        {
          title: title.value,
          modelValue: open.value,
          fullscreen: fullscreen.value,
          width: "60%",
          top: "0",
          closeOnClickModal: false,
          appendToBody: true,
          destroyOnClose: true,
          onClose: closeModal
        },
        {
          header: () =>
            h(
              "div",
              {
                class: "flex items-center justify-between px-6"
              },
              [
                h("span", {}, title.value),
                fullscreen.value
                  ? h(
                      ElIcon,
                      {
                        style: "cursor: pointer;",
                        onClick: () => (fullscreen.value = false)
                      },
                      () => h(ScaleToOriginal)
                    )
                  : h(
                      ElIcon,
                      {
                        style: "cursor: pointer;",
                        onClick: () => (fullscreen.value = true)
                      },
                      () => h(FullScreen)
                    )
              ]
            ),
          default: () =>
            h(
              "div",
              {
                style: "min-height: 96vh; overflow: auto; overflow-y: scroll"
              },
              [
                config
                  ? config.component === "pre"
                    ? h("pre", {
                        innerHTML: textContent.value,
                        style: config.style
                      })
                    : config.component === "img"
                      ? h("img", {
                          src: fileUrl.value,
                          style: config.style
                        })
                      : h(config.component, {
                          src: fileUrl.value,
                          style: config.style
                        })
                  : null
              ]
            )
        }
      );
    }
  };

  onMounted(() => {
    // 渲染对话框
    nextTick(() => {
      render(h(DialogComponent), container);
    });
  });
  async function openPreviewModal({ name, id, systemName }: FileOption) {
    if (!name || !canPreview(name)) {
      ElMessageBox.confirm("该文件不支持预览，是否下载？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        downloadFile({ name, id, systemName });
      });
      return false;
    }
    if (!id) {
      ElMessage.error("文件ID不存在");
      return false;
    }
    const fileType = getFileType(name);
    type.value = fileType;
    const location = window.location.origin;
    const apiURL =
      import.meta.env.VITE_PUBLIC_API_PATH || "/sasac-cloud/dp-api";
    const url = `${location}${apiURL}/upms/attachFiles/download/${id}?systemName=${systemName}`;
    fileUrl.value = url;

    if (fileType === "text") {
      try {
        const response = await fetch(url);
        textContent.value = await response.text();
      } catch (error) {
        console.error("加载文本内容失败:", error);
        ElMessage.error("加载文本内容失败");
      }
    }

    open.value = true;
  }
  // 关闭模态框
  function closeModal() {
    try {
      open.value = false;
    } catch (error) {
      console.error("关闭模态框失败:", error);
    }
  }

  // 清理资源
  function cleanup() {
    if (container) {
      render(null, container);
      container.remove();
      container = null;
    }
  }

  // 组件卸载时清理资源
  onUnmounted(cleanup);

  return {
    openPreviewModal
  };
}

/**
 * 根据文件id单个文件下载
 * @param option { name, id, systemName }
 * @returns
 */
export const downloadFile = (option: FileOption) => {
  return new Promise(async (resolve, reject) => {
    const { name = "附件", id, systemName } = option;
    if (!id || !systemName) {
      return reject("id或systemName不能为空");
    }
    try {
      const response = await http.request<RespVO>(
        "get",
        `/upms/attachFiles/download/${id}`,
        {
          params: {
            systemName
          }
        },
        {
          responseType: "blob"
        }
      );
      if (response) {
        const elink = document.createElement("a");
        elink.download = name;
        elink.style.display = "none";
        const blob = new Blob([response.data]);
        elink.href = URL.createObjectURL(blob);
        document.body.appendChild(elink);
        elink.click();
        document.body.removeChild(elink);
        resolve(true);
      }
    } catch (error) {
      reject(error);
    }
  });
};
/**
 * 根据文件ids下载文件压缩包
 * @param option { name, ids, systemName }
 * @returns
 */
export const downloadZip = (option: FileOption) => {
  return new Promise(async (resolve, reject) => {
    const { name = "附件", ids, systemName } = option;
    if (!ids || !systemName) {
      return reject("ids或systemName不能为空");
    }
    try {
      const response = await http.request<RespVO>(
        "get",
        `/upms/attachFiles/download/zip`,
        {
          params: {
            ids: ids.join(","),
            systemName
          }
        },
        {
          responseType: "blob"
        }
      );
      if (response) {
        const elink = document.createElement("a");
        elink.download = name;
        elink.style.display = "none";
        const blob = new Blob([response.data], { type: "application/zip" });
        elink.href = URL.createObjectURL(blob);
        document.body.appendChild(elink);
        elink.click();
        document.body.removeChild(elink);
        resolve(true);
      }
    } catch (error) {
      reject(error);
    }
  });
};

export function useFile() {
  return {
    /**
     * 根据文件id下载文件
     */
    downloadFile,
    /**
     * 根据文件ids下载文件压缩包
     */
    downloadZip,
    /**
     * 预览文件
     */
    previewFile,
    /**
     * 文件常量
     */
    FILE_CONST
  };
}
