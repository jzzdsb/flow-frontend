<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div>
    <basic-container>
      <avue-form v-model="form" :option="option" @submit="handleSubmit">
        <template v-slot:to>
          <div class="flex-c">
            <div class="mr-[10px] w-full">
              <el-select
                v-model="form.to"
                multiple
                filterable
                allow-create
                default-first-option
                :reserve-keyword="false"
                collapse-tags
                collapse-tags-tooltip
                :max-collapse-tags="10"
                placeholder="请入邮件地址,按回车或点击选项选择,可输入多个邮件地址"
              />
              <!-- <el-input
                v-model="form.to"
                placeholder="请入邮件地址,多个地址用逗号(,)隔开"
                type="textarea"
                autosize
              /> -->

              <div
                v-if="form.to && form.to.length > 0"
                class="flex justify-between"
              >
                <div>总共{{ form.to.length }}个邮箱</div>
                <el-button type="primary" link @click="form.to = undefined"
                  >清空</el-button
                >
              </div>
            </div>
            <el-popover :width="500" trigger="hover">
              <template #reference>
                <el-upload
                  :auto-upload="false"
                  :show-file-list="false"
                  accept=".xlsx,.xls,.csv"
                  action="action"
                  @change="handleImportChange"
                >
                  <el-button type="primary" icon="upload"
                    >上传群发邮件地址</el-button
                  >
                </el-upload>
              </template>
              <div>
                提示: 导入格式为Excel文件,数据格式如下:<el-image
                  style="height: 400px"
                  src="/img/tip/email-tip.png"
                />
              </div>
            </el-popover>
          </div>
        </template>
        <template v-slot:content>
          <BaseEditor v-model:value="form.content" />
        </template>
      </avue-form>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, reactive, toRefs } from "vue";
import { sendEmail } from "@/api/upms/email";
import BaseEditor from "@/components/editor/BaseEditor.vue";
export default {
  components: {
    BaseEditor
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {
        to: undefined,
        content: ""
      },
      option: {
        column: [
          {
            label: proxy.$t("upms.emailconfig.sendTo"),
            prop: "to",
            span: 24,
            rules: [
              {
                required: true,
                message: proxy.$t("upms.emailconfig.enterTargetEmail"),
                trigger: "blur"
              }
            ]
          },
          {
            label: proxy.$t("upms.emailconfig.subject"),
            prop: "title",
            span: 24,
            rules: [
              {
                required: true,
                message:
                  proxy.$t("upms.emailconfig.subject") +
                  proxy.$t("commons.notNull"),
                trigger: "blur"
              }
            ]
          },
          {
            label: proxy.$t("upms.emailconfig.content"),
            prop: "content",
            formslot: true,
            span: 24,
            rules: [
              {
                required: true,
                message:
                  proxy.$t("upms.emailconfig.content") +
                  proxy.$t("commons.notNull"),
                trigger: "blur"
              }
            ]
          }
        ]
      }
    });

    function handleSubmit(row, done) {
      sendEmail(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.emailconfig.sendSuccess"),
            type: "success"
          });
          done();
        })
        .catch(() => {
          done();
        });
    }

    /**
     * 导入群发的邮件
     */
    async function handleImportChange(file) {
      try {
        // @ts-ignore
        const fileData = await proxy.$Export.xlsx(file.raw);
        // 默认会把第一个邮箱当做header,这里处理一下
        if (fileData.header) {
          data.form.to = [];
          let keyVal = fileData.header[0];
          let resList = fileData.results?.map(item => item[keyVal]);
          console.log(keyVal);
          data.form.to.push(keyVal);

          data.form.to = [...data.form.to, ...resList];
        } else {
          //提示未找到数据
          proxy.$message.warning("没有找到数据");
        }
      } catch (e) {
        proxy.$message.warning("上传文件失败:" + e);
      }
    }

    return { ...toRefs(data), handleSubmit, handleImportChange };
  }
};
</script>
