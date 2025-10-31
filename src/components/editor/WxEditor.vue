<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div id="wxEditor">
    <div
      v-loading="quillUpdateImg"
      :element-loading-text="$t('components.editor.pleaseWaitImageUpload')"
    >
      <el-upload
        class="avatar-uploader"
        :action="serverUrl"
        name="file"
        :headers="header"
        :show-file-list="false"
        :data="uploadData"
        :on-success="uploadSuccess"
        :on-error="uploadError"
        :before-upload="beforeUpload"
      />
      <quill-editor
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
</template>
<script lang="ts">
import { quillEditor } from "vue3-quill";
import { getCurrentInstance, reactive, toRefs, ref, computed } from "vue";
import { getObj2 } from "@/api/upms/configeditor";
import { getToken } from "../../utils/auth";
export default {
  components: {
    quillEditor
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
    }
  },
  setup(props, context) {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      editorType: "",
      config: {
        language: "zh_cn",
        requestHeaders: {
          Authorization: "Bearer " + getToken().access_token
        },
        imageUploadURL: "/weixin/wxmaterial/newsImgUpload",
        imageUploadParams: {
          appId: props.uploadData.appId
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
        imageInsertButtons: ["imageBack", "|", "imageUpload", "imageManager"],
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
        imageManagerLoadURL: "/weixin/wxmaterial/devise-manager",
        imageManagerLoadParams: {
          appId: props.uploadData.appId,
          type: "image",
          count: 20,
          offset: 0
        },
        imageManagerPageSize: 20,
        imageManagerScrollOffset: 1,
        videoInsertButtons: ["videoBack", "|", "videoByURL"],
        zIndex: 99999,
        events: {
          contentChanged: () => {
            context.emit("update:value", data.content);
          },
          "imageManager.error": function () {
            alert(proxy.$t("components.editor.imageLoadError"));
          }
        }
      },
      content: props.value.replace(/data-src/g, "src"),
      quillUpdateImg: false,
      editorOption: {
        theme: "snow",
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
              ["link", "image", "video"]
            ],
            handlers: {
              image: function (value) {
                if (value) {
                  // @ts-ignore
                  document.querySelector(".avatar-uploader input").click();
                } else {
                  quill.value.format("image", false);
                }
              },
              link: function (value) {
                if (value) {
                  const href = prompt(
                    proxy.$t("components.editor.noteOnlySupportsPublicLinks")
                  );
                  quill.value.format("link", href);
                } else {
                  quill.value.format("link", false);
                }
              }
            }
          }
        }
      },
      serverUrl: "/weixin/wxmaterial/newsImgUpload",
      header: {
        Authorization: "Bearer " + getToken().access_token
      }
    });
    const myQuillEditor = ref(null);
    const quill = computed(() => myQuillEditor.value?.quill);
    (() => {
      handleGet();
    })();

    function handleGet() {
      getObj2().then(response => {
        data.editorType = response.data ? response.data.editorType : "1";
      });
    }

    function onEditorBlur() {}

    function onEditorFocus() {}

    function onEditorChange() {
      context.emit("update:value", data.content);
    }

    function beforeUpload() {
      data.quillUpdateImg = true;
    }

    function uploadSuccess(res) {
      if (res.link) {
        const length = quill.value.getSelection().index;
        quill.value.insertEmbed(length, "image", res.link);
        quill.value.setSelection(length + 1);
      } else {
        proxy.$message.error(
          proxy.$t("components.editor.imageInsertionFailed")
        );
      }

      data.quillUpdateImg = false;
    }

    function uploadError(err) {
      data.quillUpdateImg = false;
      proxy.$message.error(proxy.$t("components.editor.imageInsertionFailed"));
      try {
        let errorMsg = err.message ? JSON.parse(err.message).msg : err.message;
        proxy.$message.error(errorMsg);
      } catch (e) {}
    }

    return {
      ...toRefs(data),
      handleGet,
      onEditorBlur,
      onEditorFocus,
      onEditorChange,
      beforeUpload,
      uploadSuccess,
      uploadError,
      myQuillEditor
    };
  }
};
</script>
<style>
.editor {
  height: 500px;
  line-height: normal !important;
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
