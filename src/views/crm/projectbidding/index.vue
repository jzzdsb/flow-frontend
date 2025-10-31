<template>
  <div>
    <basic-container>
      <avue-crud ref="crud" v-model="form" v-model:page="page" :data="tableData" :permission="permissionList"
        :table-loading="tableLoading" :option="tableOption" :before-open="openPageOperation" @on-load="getPageF"
        @refresh-change="refreshChange" @row-update="handleUpdate" @row-save="handleSave" @row-del="handleDel"
        @sort-change="sortChange" @search-change="searchChange">
        <!-- 投标附件上传插槽 -->
        <template #bidAttachments-form>
          <!-- 查看态：显示标签，点击预览 -->
          <template v-if="operationType === 'view'">
            <div v-if="bidAttachmentFileList && bidAttachmentFileList.length > 0">
              <el-tag
                v-for="file in bidAttachmentFileList"
                :key="file.id"
                type="success"
                size="small"
                class="file-tag"
                style="cursor: pointer; margin: 2px;"
                @click="previewBidAttachmentByFile(file)"
              >
                {{ file.name }}
              </el-tag>
            </div>
            <span v-else class="text-gray-400">暂无附件</span>
          </template>
          <!-- 编辑/新增态：保留上传，支持点击文件名预览 -->
          <template v-else>
            <el-upload
              v-model:file-list="bidAttachmentFileList"
              action=""
              multiple
              :on-remove="deleteBidAttachmentFile"
              :http-request="uploadBidAttachmentFile"
              :on-preview="handleEditUploadPreview"
            >
              <el-button size="large" type="primary" :loading="bidAttachmentUploading" class="btn-w-full">
                点击上传投标附件
              </el-button>
            </el-upload>
          </template>
        </template>

        <!-- 投标附件表格展示插槽 -->
        <template #bidAttachments="{ row }">
          <div v-if="row.bidAttachments && row.bidAttachments.length > 0">
            <el-tag type="success" size="small" class="file-tag"
              @click="downloadBidAttachmentFile(parseFileIds(row.bidAttachments))"
              style="cursor: pointer; margin: 2px;">
              <el-icon>
                <Download />
              </el-icon>
              投标附件 ({{ parseFileIds(row.bidAttachments).length }}个)
            </el-tag>
          </div>
          <span v-else class="text-gray-400">暂无附件</span>
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, getCurrentInstance, reactive, toRefs, watch } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  // 添加文件下载相关API
  downloadAttachmentFile as downloadBidAttachmentFileApi,
  downloadZip,
  type ObjVO
} from "@/api/crm/projectbidding";
import { tableOption } from "@/const/crud/crm/projectbidding";
import { importFile, delObj as delAttachFile, getListByIds } from "@/api/upms/attachfiles";
import { Download } from "@element-plus/icons-vue";
import { useRoute } from 'vue-router';
import { onMounted } from 'vue';
import { useFile } from "@/hooks/web/useFile";
import { getUserInfo } from "@/utils/auth";


export default {
  name: "projectbidding",
  setup() {
    const route = useRoute();
    const { proxy } = getCurrentInstance();
    const { previewFile, FILE_CONST } = useFile();
    const { openPreviewModal } = previewFile();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      // 添加投标附件相关状态
      bidAttachmentFileList: [],
      bidAttachmentUploading: false,
      operationType: "", // 操作类型
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      tableOption: tableOption
    });

    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["crm:projectbidding:add"] ? true : false,
        delBtn: permissions["crm:projectbidding:del"] ? true : false,
        editBtn: permissions["crm:projectbidding:edit"] ? true : false,
        viewBtn: permissions["crm:projectbidding:get"] ? true : false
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
     * 保存
     */
    function handleSave(row: ObjVO, done, loading) {
      if (data.bidAttachmentFileList.length) {
        row.bidAttachments = [data.bidAttachmentFileList.map(item => item.id)?.join(",")];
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

    // 添加文件ID解析方法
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

    // 投标附件上传处理
    const uploadBidAttachmentFile = async ({ file }) => {
      try {
        data.bidAttachmentUploading = true;
        const formData = new FormData();
        formData.set("file", file);
        formData.set("systemName", "crm");
        formData.set("dir", "projectbidding/attachments/");
        formData.set("fileType", "4"); // 投标附件类型
        formData.set("description", "投标附件");

        let res = await importFile(file, "4", "投标附件");
        if (res.data) {
          data.bidAttachmentFileList.push({
            name: file.name,
            id: res.data.id || res.data
          });
          proxy.$message.success("附件上传成功");
        }
      } finally {
        data.bidAttachmentUploading = false;
      }
    };

    // 投标附件删除处理
    const deleteBidAttachmentFile = (file) => {
      delAttachFile(file.id).then(res => {
        proxy.$message.warning("附件删除成功");
      });
    };

    // 查看态标签点击：按文件对象预览
    const previewBidAttachmentByFile = (file) => {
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

    // 编辑态上传列表点击预览（兼容 id/url）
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

    // 投标附件下载处理
    const downloadBidAttachmentFile = async (fileIds) => {
      try {
        proxy.$message.info('正在准备下载文件...');
        const idsArray = Array.isArray(fileIds) ? fileIds : [fileIds];

        let response;
        if (idsArray.length === 1) {
          response = await downloadBidAttachmentFileApi(idsArray[0]);
        } else {
          const idsString = idsArray.join(',');
          response = await downloadZip(idsString, 'crm');
        }

        if (response && response.data) {
          let fileName = 'download';

          if (idsArray.length > 1) {
            const now = new Date();
            const timestamp = now.getFullYear().toString() +
              (now.getMonth() + 1).toString().padStart(2, '0') +
              now.getDate().toString().padStart(2, '0') +
              now.getHours().toString().padStart(2, '0') +
              now.getMinutes().toString().padStart(2, '0') +
              now.getSeconds().toString().padStart(2, '0');
            fileName = `投标附件压缩包-${timestamp}.zip`;
          } else {
            const contentDisposition = response.headers?.['content-disposition'];
            if (contentDisposition) {
              const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/);
              if (utf8Match) {
                try {
                  fileName = decodeURIComponent(utf8Match[1]);
                } catch (e) {
                  console.warn('UTF-8解码失败:', e);
                }
              } else {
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

          fileName = fileName.replace(/[<>:"/\\|?*]/g, '_');
          if (idsArray.length > 1 && !fileName.includes('.')) {
            fileName += '.zip';
          }

          const blob = new Blob([response.data], {
            type: response.headers?.['content-type'] || 'application/octet-stream'
          });

          // 修复IE浏览器兼容性类型问题
          if ((window.navigator as any).msSaveOrOpenBlob) {
            (window.navigator as any).msSaveOrOpenBlob(blob, fileName);
          } else {
            // 现代浏览器
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
          }

          proxy.$message.success('文件下载成功');
        } else {
          proxy.$message.error('下载失败：响应数据为空');
        }
      } catch (error) {
        console.error('下载文件失败:', error);
        proxy.$message.error('下载失败：' + (error.message || '未知错误'));
      }
    };

    // 批量获取文件信息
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

    // 页面操作前处理
    function openPageOperation(done, type, row) {
      console.log('openPageOperation triggered, type:', type, 'row:', row);

      data.operationType = type;
      data.bidAttachmentFileList = [];

      if (data.operationType == "add") {
        // 新增时清空文件列表并自动填入登录用户信息
        const userInfo = getUserInfo();
        console.log('Current user info:', userInfo);

        if (userInfo && userInfo.sysUser) {
          if (row) {
            row.bidManagerId = userInfo.sysUser.id;
            row.bidManager = userInfo.sysUser.nickName;

            // 如果是从商机跳转过来的，自动关联商机信息
            const opportunityId = route.query.opportunityId;
            const opportunityName = route.query.opportunityName;
            const hasOpportunity = route.query.hasOpportunity;
            if (opportunityId) {
              row.opportunityId = opportunityId;
              row.projectName = opportunityName || ''; // 使用商机名称作为项目名称
              row.hasOpportunity = hasOpportunity;
            } else {
              // 如果不是从商机跳转过来的，清空商机相关信息
              row.opportunityId = '';
              row.hasOpportunity = '0'; // 默认设置为无关联商机
            }
          }

          data.form.bidManagerId = userInfo.sysUser.id;
          data.form.bidManager = userInfo.sysUser.nickName;

          // 关联商机信息到表单
          const opportunityId = route.query.opportunityId;
          const opportunityName = route.query.opportunityName;
          const hasOpportunity = route.query.hasOpportunity;
          if (opportunityId) {
            data.form.opportunityId = opportunityId;
            data.form.projectName = opportunityName || '';
            data.form.hasOpportunity = hasOpportunity;
          } else {
            // 如果不是从商机跳转过来的，清空商机相关信息
            data.form.opportunityId = '';
            data.form.hasOpportunity = '0'; // 默认设置为无关联商机
          }
        }
      } else if (data.operationType == "edit" || data.operationType == "view") {
        // 编辑或查看时加载文件信息
        if (data.form.bidAttachments) {
          const bidAttachmentFileIds = parseFileIds(data.form.bidAttachments);
          if (bidAttachmentFileIds.length > 0) {
            getFileInfoByIds(bidAttachmentFileIds).then(files => {
              data.bidAttachmentFileList = files.map(file => ({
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

    // 检查是否需要自动打开新增弹窗
    function checkAutoAddDialog() {
      const autoAdd = route.query.autoAdd;
      if (autoAdd === 'true') {
        // 延迟一下确保页面完全加载
        setTimeout(() => {
          // 触发新增操作
          const crudRef = proxy.$refs.crud;
          if (crudRef && crudRef.rowAdd) {
            crudRef.rowAdd();
          }
        }, 500);
      }
    }

    // 页面挂载后检查是否需要自动打开新增弹窗
    onMounted(() => {
      checkAutoAddDialog();
    });

    // 监听上传状态，过滤无效文件
    watch(
      () => data.bidAttachmentUploading,
      (newV, oldV) => {
        data.bidAttachmentFileList = data.bidAttachmentFileList.filter(item => item.id);
      }
    );

    /**
     * 修改
     * @param row
     */
    function handleUpdate(row: ObjVO, index, done, loading) {
      if (data.bidAttachmentFileList.length) {
        row.bidAttachments = [data.bidAttachmentFileList.map(item => item.id)?.join(",")];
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
      // 添加文件相关方法
      uploadBidAttachmentFile,
      deleteBidAttachmentFile,
      previewBidAttachmentByFile,
      handleEditUploadPreview,
      downloadBidAttachmentFile,
      parseFileIds,
      openPageOperation,
      getFileInfoByIds,
      checkAutoAddDialog // 添加新方法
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
