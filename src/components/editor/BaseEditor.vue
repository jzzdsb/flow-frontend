<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div id="baseEditor">
    <div v-if="disabled">
      <div class="ql-snow">
        <div class="ql-editor ql-disabled" v-html="content" />
      </div>
    </div>
    <div v-else style="width: 100%; min-height: 400px">
      <div>
        <quillEditor
          ref="myQuillEditor"
          v-model:value="content"
          class="editor"
          :options="editorOption"
          @blur="onEditorBlur"
          @focus="onEditorFocus"
          @change="onEditorChange"
        />
      </div>
    </div>
    <QuillLinkDialog
      v-if="!disabled"
      ref="quillLinkDialogRef"
      :shopId="shopId"
      :clientType="clientType"
    />
  </div>
</template>
<script lang="ts">
import {
  reactive,
  toRefs,
  ref,
  computed,
  getCurrentInstance,
  watch,
  defineAsyncComponent
} from "vue";
import { http } from "@/utils/http";
// https://flyween.github.io/vue3-quill/
// example: https://github.com/flyween/vue3-quill
// https://quilljs.com/docs/quickstart
import { Quill, quillEditor } from "vue3-quill";
import ImageUploader from "quill-image-uploader";
import "quill-image-uploader/dist/quill.imageUploader.min.css";
Quill.register("modules/imageUploader", ImageUploader);
// 主要处理上传富文本视频时, 将原有iframe替换为video标签,实现小程序端兼容
import VideoBlot from "./quill/blot";
import VideoBlock from "./quill/video";
VideoBlot(Quill);
Quill.register(VideoBlock, true);
import QuillLinkDialog from "./quill/quill-link-dialog.vue";

import { getObj2 } from "@/api/upms/configeditor";
import { getToken } from "@/utils/auth";
export default {
  components: {
    quillEditor,
    QuillLinkDialog
  },
  props: {
    uploadData: {
      type: Object
    },
    value: {
      type: String
    },
    maxSize: {
      type: Number,
      default: 4000
    },
    disabled: {
      type: Boolean,
      default: false
    },
    /**
     * 选择链接时用到
     */
    shopId: {
      type: String
    },
    /**
     * 选择链接时用到
     */
    clientType: {
      type: String,
      default: ""
    }
  },
  setup(props, context) {
    const { proxy } = getCurrentInstance();
    const quillLinkDialogRef = ref(null);
    const quill = computed(() => myQuillEditor.value?.quill);
    const data = reactive({
      editorType: "3",
      config: {
        language: "zh_cn",
        heightMin: 400,
        requestHeaders: {
          Authorization: "Bearer " + getToken().access_token
        },
        imageUploadURL: "/upms/file/upload",
        imageUploadParams: {
          dir: "editor/",
          fileType: "image"
        },
        toolbarButtons: {
          moreText: {
            buttons: [
              "bold",
              "italic",
              "underline",
              "strikeThrough",
              "subscript",
              "superscript",
              "fontFamily",
              "fontSize",
              "textColor",
              "backgroundColor",
              "inlineClass",
              "inlineStyle",
              "clearFormatting"
            ]
          },
          moreParagraph: {
            buttons: [
              "alignLeft",
              "alignCenter",
              "formatOLSimple",
              "alignRight",
              "alignJustify",
              "formatOL",
              "formatUL",
              "paragraphFormat",
              "paragraphStyle",
              "lineHeight",
              "outdent",
              "indent",
              "quote"
            ]
          },
          moreRich: {
            buttons: [
              "insertLink",
              "insertImage",
              "insertVideo",
              "insertTable",
              "emoticons",
              "fontAwesome",
              "specialCharacters",
              "embedly",
              "insertHR"
            ]
          },
          moreMisc: {
            buttons: [
              "undo",
              "redo",
              "fullscreen",
              "print",
              "getPDF",
              "spellChecker",
              "selectAll",
              "html",
              "help"
            ],
            align: "right",
            buttonsVisible: 2
          }
        },
        fontFamilySelection: true,
        fontSizeSelection: true,
        paragraphFormatSelection: true,
        quickInsertButtons: ["image", "table", "ul", "ol", "hr"],
        linkInsertButtons: ["linkBack"],
        imageInsertButtons: ["imageBack", "|", "imageUpload"],
        imageEditButtons: [
          "imageReplace",
          "imageAlign",
          "imageRemove",
          "|",
          "imageLink",
          "linkOpen",
          "linkEdit",
          "linkRemove",
          "-",
          "imageDisplay",
          "imageStyle",
          "imageAlt",
          "imageSize"
        ],
        videoInsertButtons: ["videoBack", "|", "videoByURL"],
        zIndex: 99999,
        events: {
          contentChanged: () => {
            context.emit("update:value", data.content);
          }
        }
      },
      content: props.value,
      quillUpdateImg: false,
      editorOption: {
        theme: "snow",
        heightMin: 400,
        placeholder: proxy.$t("components.editor.enterArticleContent"),
        modules: {
          toolbar: {
            container: [
              ["bold", "italic", "underline", "strike"],
              ["blockquote", "code-block"],
              [
                {
                  header: 1
                },
                {
                  header: 2
                }
              ],
              [
                {
                  list: "ordered"
                },
                {
                  list: "bullet"
                }
              ],
              [
                {
                  script: "sub"
                },
                {
                  script: "super"
                }
              ],
              [
                {
                  indent: "-1"
                },
                {
                  indent: "+1"
                }
              ],
              [
                {
                  size: ["small", false, "large", "huge"]
                }
              ],
              [
                {
                  header: [1, 2, 3, 4, 5, 6, false]
                }
              ],
              [
                {
                  color: []
                },
                {
                  background: []
                }
              ],
              [
                {
                  font: []
                }
              ],
              [
                {
                  align: []
                }
              ],
              ["clean"],
              ["table", "link", "image", "video"]
            ],
            handlers: {
              link: async function (value) {
                // 设置链接
                if (value) {
                  let curSelect = this.quill.getSelection();
                  quillLinkDialogRef.value
                    .confirm()
                    .then(href => {
                      this.quill.setSelection(
                        curSelect.index,
                        curSelect.length
                      );
                      this.quill.format("link", href);
                    })
                    .catch(e => {
                      this.quill.format("link", false);
                    });
                } else {
                  this.quill.format("link", false);
                }
              }
            }
          },

          imageUploader: {
            upload: file => {
              return new Promise((resolve, reject) => {
                http
                  .post(
                    "/upms/file/upload",
                    {
                      data: {
                        file,
                        dir: "editor/",
                        fileType: "image"
                      }
                    },
                    {
                      headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: "Bearer " + getToken().access_token
                      }
                    }
                  )
                  .then((response: any) => {
                    // console.log("上传成功", response.data.link);
                    resolve(response.data.link);
                  })
                  .catch(error => {
                    console.error("上传失败", error);
                    if (error && error.status == 413) {
                      // 提示图片太大
                      proxy.$message.error(proxy.$t("commons.fileTooLarge"));
                    } else {
                      proxy.$message.error(
                        proxy.$t("components.editor.imageInsertionFailed")
                      );
                    }
                    reject();
                  });
              });
            }
          }
        }
      }
    });
    const myQuillEditor = ref(null);
    (() => {
      handleGet();
    })();
    watch(
      () => props.value,
      () => {
        data.content = props.value;
      }
    );

    function handleGet() {
      getObj2().then(response => {
        data.editorType = response.data ? response.data.editorType : "1";
      });
    }

    function onEditorBlur() {
      // console.log(proxy.$t("components.editor.lostFocusEvent"));
    }

    function onEditorFocus() {
      // console.log(proxy.$t("components.editor.focusEvent"));
    }

    function onEditorChange() {
      // console.log("内容改变事件");
      context.emit("update:value", data.content);
    }
    function onWangEditorChange(content) {
      // console.log("内容改变事件");
      context.emit("update:value", content);
    }

    return {
      ...toRefs(data),
      quillLinkDialogRef,
      handleGet,
      onEditorBlur,
      onEditorFocus,
      onEditorChange,
      onWangEditorChange,
      myQuillEditor
    };
  }
};
</script>
<style lang="scss">
.editor {
  height: auto;
  min-height: 400px;
  line-height: normal !important;
}
.ql-snow .ql-disabled {
  padding: 0 !important;
}
// 不显示a标签下划线
.ql-snow .ql-editor a {
  text-decoration: none !important;
}
// 去掉图片间歇
.ql-snow .ql-editor img {
  vertical-align: middle !important;
}

.ql-snow .ql-tooltip[data-mode="link"]::before {
  content: "请输入链接地址:";
}

.ql-snow .ql-tooltip.ql-editing a.ql-action::after {
  padding-right: 0;
  content: "保存";
  border-right: 0;
}

.ql-snow .ql-tooltip[data-mode="video"]::before {
  content: "请输入视频地址:";
}

.ql-snow .ql-picker.ql-size .ql-picker-label::before,
.ql-snow .ql-picker.ql-size .ql-picker-item::before {
  content: "14px";
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="small"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="small"]::before {
  content: "10px";
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="large"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="large"]::before {
  content: "18px";
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="huge"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="huge"]::before {
  content: "32px";
}

.ql-snow .ql-picker.ql-header .ql-picker-label::before,
.ql-snow .ql-picker.ql-header .ql-picker-item::before {
  content: "文本";
}

.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
  content: "标题1";
}

.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
  content: "标题2";
}

.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="3"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="3"]::before {
  content: "标题3";
}

.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="4"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="4"]::before {
  content: "标题4";
}

.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="5"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="5"]::before {
  content: "标题5";
}

.ql-snow .ql-picker.ql-header .ql-picker-label[data-value="6"]::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value="6"]::before {
  content: "标题6";
}

.ql-snow .ql-picker.ql-font .ql-picker-label::before,
.ql-snow .ql-picker.ql-font .ql-picker-item::before {
  content: "标准字体";
}

.ql-snow .ql-picker.ql-font .ql-picker-label[data-value="serif"]::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value="serif"]::before {
  content: "衬线字体";
}

.ql-snow .ql-picker.ql-font .ql-picker-label[data-value="monospace"]::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value="monospace"]::before {
  content: "等宽字体";
}
</style>
