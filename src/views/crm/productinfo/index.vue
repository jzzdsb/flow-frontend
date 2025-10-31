<template>
  <div>
    <basic-container>
      <avue-crud ref="crud" v-model="form" v-model:page="page" :data="tableData" :permission="permissionList"
        :table-loading="tableLoading" :option="tableOption" :before-open="openPageOperation" @on-load="getPageF" @refresh-change="refreshChange"
        @row-update="handleUpdate" @row-save="handleSave" @row-del="handleDel" @sort-change="sortChange"
        @search-change="searchChange">
        <!-- 新增：表单上传插槽（产品附件） -->
        <template #file-form>
          <!-- 查看模式下显示附件标签，点击预览 -->
          <template v-if="operationType === 'view'">
            <div v-if="productAttachmentFileList && productAttachmentFileList.length > 0">
              <el-tag
                v-for="file in productAttachmentFileList"
                :key="file.id"
                type="success"
                size="small"
                class="file-tag"
                style="cursor: pointer; margin: 2px;"
                @click="previewProductAttachmentByFile(file)"
              >
                {{ file.name }}
              </el-tag>
            </div>
            <span v-else class="text-gray-400">暂无附件</span>
          </template>
          <!-- 非查看模式保留原上传 -->
          <template v-else>
            <el-upload
              v-model:file-list="productAttachmentFileList"
              action=""
              multiple
              :on-remove="deleteProductAttachment"
              :http-request="uploadProductAttachment"
              :on-preview="handleEditUploadPreview"
            >
              <el-button
                size="large"
                type="primary"
                :loading="attachmentUploading"
                class="btn-w-full"
              >
                点击上传产品附件
              </el-button>
            </el-upload>
          </template>
        </template>

        <!-- 列表页附件列点击下载（保留原行为） -->
        <template #file="{ row }">
          <div v-if="row.file && row.file.length > 0">
            <el-tag
              type="success"
              size="small"
              class="file-tag"
              @click="downloadProductAttachment(parseFileIds(row.file))"
              style="cursor: pointer; margin: 2px;"
            >
              <el-icon>
                <Download />
              </el-icon>
              产品附件 ({{ parseFileIds(row.file).length }}个)
            </el-tag>
          </div>
          <span v-else class="text-gray-400">暂无附件</span>
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * CRM产品信息表列表页面
 */
import { computed, getCurrentInstance, reactive, toRefs, watch } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  addObj,
  putObj,
  delObj,
  downloadTemplate,
  importFile,
  type ObjVO
} from "@/api/crm/productinfo";
import { tableOption } from "@/const/crud/crm/productinfo";
import { importFile as importAttachFile, delObj as delAttachFile, getListByIds } from "@/api/upms/attachfiles";
// 将 useFile 替换为合同页的通用下载API
import { downloadAttachmentFile as downloadAttachmentFileApi, downloadZip } from "@/api/crm/contractinfo";
import { Download } from "@element-plus/icons-vue";
import { useFile } from "@/hooks/web/useFile";

export default {
  name: "productinfo",
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      productAttachmentFileList: [],
      attachmentUploading: false,
      operationType: "",
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      downloadLoading: false,
      importLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["crm:productinfo:add"] ? true : false,
        delBtn: permissions["crm:productinfo:del"] ? true : false,
        editBtn: permissions["crm:productinfo:edit"] ? true : false,
        viewBtn: permissions["crm:productinfo:get"] ? true : false
      };
    });
    /**
     * 分页加载数据
     */
    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(filterForm({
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
      // 新增：保存附件ID到row.file
      if (data.productAttachmentFileList.length) {
        row.file = [data.productAttachmentFileList.map(item => item.id)?.join(",")];
      }
      putObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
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
      // 新增：保存附件ID到row.file
      if (data.productAttachmentFileList.length) {
        row.file = [data.productAttachmentFileList.map(item => item.id)?.join(",")];
      }
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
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

    /**
     * 文件下载
     */
    function handleDownloadTemplate() {
      data.downloadLoading = true;
      downloadTemplate()
        .then(response => {
          // 创建下载链接
          const blob = new Blob([response.data], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "产品信息上传模板文件.xlsx";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          proxy.$message({
            showClose: true,
            message: "模板下载成功",
            type: "success"
          });
        })
        .catch(() => {
          proxy.$message({
            showClose: true,
            message: "模板下载失败",
            type: "error"
          });
        })
        .finally(() => {
          data.downloadLoading = false;
        });
    }

    /**
     * 文件上传前验证
     */
    function handleBeforeUpload(file) {
      const isExcel = file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel";
      const isLt10M = file.size / 1024 / 1024 < 10;

      if (!isExcel) {
        proxy.$message({
          showClose: true,
          message: "只能上传Excel文件",
          type: "error"
        });
        return false;
      }
      if (!isLt10M) {
        proxy.$message({
          showClose: true,
          message: "文件大小不能超过10MB",
          type: "error"
        });
        return false;
      }
      return true;
    }

    /**
     * 文件导入
     */
    function handleFileImport(options): Promise<void> {
      data.importLoading = true;
      return importFile(options.file)
        .then(response => {
          proxy.$message({
            showClose: true,
            message: "文件导入成功",
            type: "success"
          });
          // 刷新表格数据
          getPageF(data.page);
        })
        .catch(error => {
          const message = error.response?.data?.message || "文件导入失败";
          proxy.$message({
            showClose: true,
            message: message,
            type: "error"
          });
        })
        .finally(() => {
          data.importLoading = false;
        });
    }



    /**
     * 打开新增/编辑/查看弹窗时，回显附件
     */
    function openPageOperation(done, type, row) {
      data.operationType = type;
      data.productAttachmentFileList = [];

      if (data.operationType === "add") {
        // 新增时无需处理
      } else if (data.operationType === "edit" || data.operationType === "view") {
        if (data.form.file) {
          const fileIds = parseFileIds(data.form.file);
          if (fileIds.length > 0) {
            getFileInfoByIds(fileIds).then(files => {
              data.productAttachmentFileList = files.map(file => ({
                name: file.name,
                id: file.id,
                type: file.type
              }));
            });
          }
        }
      }
      done();
    }

    /**
     * 上传产品附件
     */
    const uploadProductAttachment = async ({ file }) => {
      try {
        data.attachmentUploading = true;
        const res = await importAttachFile(file, "4", "产品附件");
        if (res.data) {
          data.productAttachmentFileList.push({
            name: file.name,
            id: res.data.id || res.data
          });
          proxy.$message.success("附件上传成功");
        }
      } finally {
        data.attachmentUploading = false;
      }
    };

    /**
     * 删除产品附件
     */
    const deleteProductAttachment = (file) => {
      delAttachFile(file.id).then(() => {
        proxy.$message.warning("附件删除成功");
      });
    };

    /**
     * 过滤无效上传项
     */
    watch(
      () => data.attachmentUploading,
      () => {
        data.productAttachmentFileList = data.productAttachmentFileList.filter(item => item.id);
      }
    );

    /**
     * 解析file字段为ID数组（支持["id1,id2"]或["id1","id2"]）
     */
    const parseFileIds = (fileData) => {
      if (!fileData) return [];
      if (Array.isArray(fileData)) {
        if (fileData.length > 1) {
          return fileData.filter(id => id && id.trim());
        } else {
          const fileStr = fileData[0] || "";
          if (fileStr.includes(',')) {
            return fileStr.split(",").filter(id => id.trim());
          } else {
            return [fileStr].filter(id => id && id.trim());
          }
        }
      }
      if (typeof fileData === 'string') {
        return fileData.split(",").filter(id => id.trim());
      }
      return [];
    };

    /**
     * 批量获取附件信息回显
     */
    async function getFileInfoByIds(fileIds: string[]) {
      if (!fileIds || fileIds.length === 0) return [];
      try {
        const idsString = fileIds.join(',');
        const response = await getListByIds(idsString);
        if (response.data && Array.isArray(response.data)) {
          return response.data;
        }
        return [];
      } catch (error) {
        console.error('获取文件信息失败:', error);
        return [];
      }
    }

    /**
     * 下载产品附件（参考合同页 downloadAttachmentFile）
     */
    const downloadProductAttachment = async (fileIds) => {
      try {
        proxy.$message.info('正在准备下载文件...');
        const idsArray = Array.isArray(fileIds) ? fileIds : [fileIds];

        let response;
        if (idsArray.length === 1) {
          // 单个文件使用通用下载接口
          response = await downloadAttachmentFileApi(idsArray[0]);
        } else {
          // 多个文件使用打包下载接口（ids 逗号分隔）
          const idsString = idsArray.join(',');
          response = await downloadZip(idsString, 'crm');
        }

        if (response && response.data) {
          // 从响应头中获取文件名
          let fileName = 'download';

          if (idsArray.length > 1) {
            // 多文件打包：生成时间戳 zip 名称
            const now = new Date();
            const timestamp = now.getFullYear().toString() +
              (now.getMonth() + 1).toString().padStart(2, '0') +
              now.getDate().toString().padStart(2, '0') +
              now.getHours().toString().padStart(2, '0') +
              now.getMinutes().toString().padStart(2, '0') +
              now.getSeconds().toString().padStart(2, '0');
            fileName = `文件压缩包-${timestamp}.zip`;
          } else {
            const contentDisposition = response.headers?.['content-disposition'];
            if (contentDisposition) {
              // 优先解析 filename*=UTF-8'' 格式
              const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/);
              if (utf8Match) {
                try {
                  fileName = decodeURIComponent(utf8Match[1]);
                } catch (e) {
                  console.warn('UTF-8解码失败:', e);
                }
              } else {
                // 解析 filename= 格式
                const normalMatch = contentDisposition.match(/filename=([^;]+)/);
                if (normalMatch) {
                  fileName = normalMatch[1].replace(/"/g, '');
                  try {
                    fileName = decodeURIComponent(fileName);
                  } catch (e) {
                    try {
                      fileName = decodeURIComponent(escape(fileName));
                    } catch (e2) {
                      console.warn('文件名解码失败:', e2);
                    }
                  }
                }
              }
            }
          }

          // 清理非法字符与扩展名兜底
          fileName = fileName.replace(/[<>:"/\\|?*]/g, '_');
          if (idsArray.length > 1 && !fileName.includes('.')) {
            fileName += '.zip';
          }

          // 创建 Blob 并下载
          const blob = new Blob([response.data], {
            type: response.headers?.['content-type'] || 'application/octet-stream'
          });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = fileName;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          proxy.$message.success('文件下载成功');
        } else {
          proxy.$message.error('下载失败：响应数据为空');
        }
      } catch (error) {
        console.error('下载文件失败:', error);
        proxy.$message.error('下载失败：' + (error.message || '未知错误'));
      }
    };

    const { previewFile, FILE_CONST } = useFile();
    const { openPreviewModal } = previewFile();

    // 列表页附件标签点击：预览第一个附件（如不支持预览将提示下载）
    const previewProductAttachment = async (fileIds) => {
      try {
        const idsArray = Array.isArray(fileIds) ? fileIds : [fileIds];
        if (!idsArray.length) {
          proxy.$message.warning("暂无附件");
          return;
        }
        const files = await getFileInfoByIds(idsArray);
        if (files && files.length > 0) {
          const file = files[0];
          openPreviewModal({
            id: file.id,
            name: file.name,
            systemName: FILE_CONST.FILE_BUCKET_CONST.CRM
          });
        } else {
          proxy.$message.error("未找到附件信息");
        }
      } catch (error) {
        proxy.$message.error("预览失败：" + (error.message || "未知错误"));
      }
    };

    // 查看弹窗内标签点击：按文件预览
    const previewProductAttachmentByFile = (file) => {
      if (!file || !file.id) {
        proxy.$message.warning("附件信息不完整");
        return;
      }
      openPreviewModal({
        id: file.id,
        name: file.name,
        systemName: FILE_CONST.FILE_BUCKET_CONST.CRM
      });
    };

    // 编辑弹窗上传列表点击预览
    const handleEditUploadPreview = (file) => {
      const fileId = file?.id || file?.url;
      if (!fileId) {
        proxy.$message.warning("附件信息不完整");
        return;
      }
      openPreviewModal({
        id: fileId,
        name: file.name,
        systemName: FILE_CONST.FILE_BUCKET_CONST.CRM
      });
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
      handleDownloadTemplate,
      handleBeforeUpload,
      handleFileImport,
      // 新增返回
      openPageOperation,
      uploadProductAttachment,
      deleteProductAttachment,
      parseFileIds,
      downloadProductAttachment,
      previewProductAttachment,
      previewProductAttachmentByFile,
      handleEditUploadPreview
    };
  }
};
</script>

<style lang="scss" scoped>
.file-tag {
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  .el-icon {
    margin-right: 4px;
  }
}
.text-gray-400 {
  color: #21c159;
  font-size: 12px;
}
</style>
