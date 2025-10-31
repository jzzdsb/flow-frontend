<template>
  <div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model="form"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        :before-open="openPageOperation"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #menu="{ row }">
          <el-button
            v-if="row.fileId"
            type="primary"
            text
            icon="download"
            :loading="downloading"
            @click="downloadFile(row)"
            >点击下载
          </el-button>
        </template>
        <template #fileId-form>
          <el-upload
            v-model:file-list="fileList"
            action=""
            multiple
            :on-remove="deleteFile"
            :http-request="uploadSuccess"
          >
            <el-button
              size="large"
              type="primary"
              :loading="uploading"
              class="btn-w-full"
              >点击上传</el-button
            >
          </el-upload>
        </template>
      </avue-crud>
      <ys-dialog-common
        :dialogShow="fileDownloadShow"
        :fullScreenShow="fullScreenShow"
        :title="fileDownloadTitle + '附件下载'"
        @fullChange="fullScreenShow = !fullScreenShow"
        @cancel="cancelDialog"
      >
        <div
          v-if="fileDownloadList.length"
          class="file-flex-container"
          :style="{
            'grid-template-columns': fullScreenShow ? '1fr 1fr' : '1fr'
          }"
        >
          <el-card v-for="(item, index) in fileDownloadList" :key="index">
            <el-row>
              <el-col :span="2" class="flex-flex-container-item">
                <el-icon>
                  <Document />
                </el-icon>
              </el-col>
              <el-col
                :span="15"
                class="flex-flex-container-item"
                style="justify-content: start"
              >
                <el-tag style="font-weight: bold; font-size: 13px">{{
                  item.name
                }}</el-tag>
              </el-col>
              <el-col :span="7" class="flex-flex-container-item">
                <el-button
                  icon="delete"
                  type="danger"
                  link
                  @click="fileOperation(item, 'delete')"
                  >删除</el-button
                >
                <el-button
                  icon="download"
                  type="primary"
                  link
                  @click="fileOperation(item, 'download')"
                  >下载</el-button
                >
              </el-col>
            </el-row>
          </el-card>
        </div>
        <div v-else>
          <el-empty description="无可下载文件" />
        </div>
        <template #btnBottom>
          <el-button
            type="primary"
            @click="fileOperation(null, 'batchDownload')"
            >下载压缩文件</el-button
          >
        </template>
      </ys-dialog-common>
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 系统消息表列表页面
 */
import {
  computed,
  getCurrentInstance,
  reactive,
  toRefs,
  defineProps,
  onMounted,
  onUpdated,
  watch,
  onBeforeMount
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
// import FileUpload from "@/components/gzjg/file/FileUpload.vue";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  type ObjVO,
  passportDownloadZip
} from "@/api/passport/sysmessage";
import { tableOption } from "@/const/crud/passport/sysmessage";
import { tableOptionDialog } from "@/const/crud/passport/sysmessagedialog";
// import { ElMessage, UploadProps } from "element-plus";
import { getToken } from "@/utils/auth";
// import { delApi } from "@/api/gcbd-kjcx/base/public";
import {
  passportUpload,
  passportDownload,
  delMessageFile,
  getMessageFile
} from "@/api/passport/sysmessage";
// import { downloadMap } from "@/views/gcbd-kjcx/public";
// import download from "@/utils/gcbd-download";
import { useRoute } from "vue-router";
// import { onActivated } from "@vue/runtime-core";
// import { deleteFormData } from "@/api/gcbd-design/form";
import { downloadBlobFile } from "@/utils/file-util";

export default {
  name: "sysmessage",
  props: {
    isRouter: {
      type: Boolean,
      default: true
    },
    messageTitle: String
  },
  setup(props) {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      tableOption: tableOption,
      headers: {
        Authorization: "Bearer " + getToken().access_token
      },
      action: "/passport/sysfile/upload",
      fileList: [],
      operationType: "",
      uploading: false,
      downloading: false,
      fileDownloadTitle: "",
      fileDownloadShow: false,
      fullScreenShow: false,
      fileDownloadList: []
    });
    const currentRoute = useRoute();
    // 首页预警信息，需要做弹框展示对应预警类型的列表内容
    const tableOptionSet = onBeforeMount(() => {
      if (props.isRouter) {
        data.tableOption = tableOption;
      } else {
        data.tableOption = tableOptionDialog;
        if (props.messageTitle) {
          data.paramsSearch.messageTitle = props.messageTitle;
        }
      }

      if (currentRoute.query.id) {
        data.paramsSearch.id = currentRoute.query.id;
      }
    });
    const messageTitleWatch = watch(props, () => {}, { deep: true });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["passport:sysmessage:add"] ? true : false,
        delBtn: permissions["passport:sysmessage:del"] ? true : false,
        editBtn: permissions["passport:sysmessage:edit"] ? true : false,
        viewBtn: permissions["passport:sysmessage:get"] ? true : false
      };
    });

    /**
     * 分页加载数据
     */
    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        filterForm({
          current: page.currentPage,
          size: page.pageSize,
          descs: data.page.descs,
          ascs: data.page.ascs,
          ...params,
          ...data.paramsSearch
        })
      )
        .then(response => {
          data.tableData = response.data.records;
          data.page.total = response.data.total;
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
          data.tableLoading = false;
        })
        .catch(() => {
          data.tableLoading = false;
        });
    }

    /**
     * 删除
     * @param row
     */
    function handleDel(row: ObjVO) {
      proxy
        .$confirm(proxy.$t("commons.confirmDelete"), proxy.$t("commons.tip"), {
          confirmButtonText: proxy.$t("commons.confirm"),
          cancelButtonText: proxy.$t("commons.cancel"),
          type: "warning"
        })
        .then(function () {
          return delObj(row.id);
        })
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
          getPageF(data.page);
        });
    }

    /**
     * 修改
     * @param row
     */
    function handleUpdate(row: ObjVO, index, done, loading) {
      if (data.fileList.length) {
        row.fileId = data.fileList.map(item => item.id)?.join(",");
      }
      putObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          data.fileList = [];
          done();
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
    }

    /**
     * 保存
     */
    function handleSave(row: ObjVO, done, loading) {
      if (data.fileList.length) {
        row.fileId = data.fileList.map(item => item.id)?.join(",");
      }
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          data.fileList = [];
          done();
          getPageF(data.page);
        })
        .catch(() => {
          loading();
        });
    }

    /**
     * 搜索
     */
    function searchChange(params, done) {
      params = filterForm(params);
      data.paramsSearch = params;
      data.page.currentPage = 1;
      getPageF(data.page, params);
      done();
    }

    /**
     * 排序
     */
    function sortChange(val) {
      const prop = val.prop
        ? val.prop.replace(/([A-Z])/g, "_$1").toLowerCase()
        : "";

      if (val.order == "ascending") {
        data.page.descs = "";
        data.page.ascs = prop;
      } else if (val.order == "descending") {
        data.page.ascs = "";
        data.page.descs = prop;
      } else {
        data.page.ascs = "";
        data.page.descs = "";
      }
      getPageF(data.page);
    }

    /**
     * 刷新
     */
    function refreshChange() {
      getPageF(data.page);
    }

    let formData;
    const uploadSuccess = async ({ file }) => {
      try {
        data.uploading = true;
        formData = new FormData();
        formData.set("file", file);
        let res = await passportUpload(formData);
        if (res.data) {
          data.fileList.push({ name: file.name, id: res.data });
          proxy.$message.success("上传成功");
        }
      } finally {
        data.uploading = false;
      }
    };

    watch(
      () => data.uploading,
      (newV, oldV) => {
        data.fileList = data.fileList.filter(item => item.id);
      }
    );

    async function downloadFile(row) {
      data.fileDownloadTitle = row.messageTitle;
      data.fileDownloadList = [];
      data.fileDownloadShow = true;
      data.form = row;
      try {
        data.downloading = true;
        if (row.fileId) {
          const fileIdList = row.fileId.split(",");
          fileIdList.forEach(fileId => {
            getMessageFile(fileId).then(res => {
              if (res.data) {
                data.fileDownloadList.push({
                  name: res.data.name,
                  id: res.data.id,
                  type: res.data.type
                });
              }
            });
          });
        }
      } finally {
        data.downloading = false;
      }
    }

    function deleteFile(file) {
      console.log("deleteFile", file);
      delMessageFile(file.id).then(res => {
        proxy.$message.warning("附件删除成功");
      });
    }

    function setFileList(fileList) {
      fileList.forEach(async fileId => {
        const res = await getMessageFile(fileId);
        if (res.data) {
          data.fileList.push({
            name: res?.data?.name,
            id: res?.data?.id,
            type: res.data.type
          });
        }
      });
    }

    function openPageOperation(done, type, row) {
      data.operationType = type;
      data.fileList = [];
      console.log("data.form", data.form);
      if (data.operationType == "add") {
      } else if (data.operationType == "edit") {
        if (data.form.fileId) {
          setFileList(data.form.fileId.split(","));
        }
      }
      done();
    }

    function fileOperation(item, type) {
      if (type === "delete") {
        proxy
          .$confirm(
            proxy.$t("commons.confirmDelete"),
            proxy.$t("commons.tip"),
            {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            }
          )
          .then(function () {
            deleteMessageFiles([item.id]);
          });
      }
      // 批量删除
      if (type === "batchDelete") {
        proxy
          .$confirm(
            proxy.$t("commons.confirmDelete"),
            proxy.$t("commons.tip"),
            {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            }
          )
          .then(function () {
            return deleteMessageFiles(
              data.fileDownloadList.map(item => item.id)
            );
          });
      }
      if (type === "download") {
        passportDownload(item.id).then(res => {
          if (res.data) {
            downloadBlobFile(res.data, item.name);
          }
        });
      }

      // 批量下载，下载的压缩包
      if (type === "batchDownload") {
        const param = { ids: [...data.fileDownloadList.map(item => item.id)] };
        passportDownloadZip(param).then(res => {
          if (res.data) {
            downloadBlobFile(res.data, item.name);
          }
        });
      }
    }

    function deleteMessageFiles(ids) {
      if (ids.length) {
        ids.forEach(async id => {
          await delMessageFile(id).then(res => {
            if (res.data) {
              for (let i = 0; i < data.fileList.length; i++) {
                if (data.fileList[i].id == id) {
                  data.fileList.splice(i, 1);
                  break;
                }
              }
            }
          });
        });
        data.fileDownloadList = data.fileDownloadList.filter(
          item => !ids.includes(item.id)
        );
        data.form.fileId = data.form.fileId
          .split(",")
          ?.filter(id => !ids.includes(id))
          ?.join(",");
        putObj(data.form)
          .then(() => {
            proxy.$message({
              showClose: true,
              message: proxy.$t("commons.updateSuccess"),
              type: "success"
            });
            data.form = {};
            getPageF(data.page);
          })
          .catch(() => {});
      }
    }

    const cancelDialog = show => {
      data.fileDownloadShow = show;
    };

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange,
      tableOptionSet,
      messageTitleWatch,
      uploadSuccess,
      downloadFile,
      deleteFile,
      currentRoute,
      openPageOperation,
      fileOperation,
      cancelDialog
    };
  }
};
</script>

<style lang="scss" scoped>
.btn-w-full {
  width: 354px;
}

.file-flex-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.flex-flex-container-item {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 0;
}
</style>
