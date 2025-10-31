<template>
  <div>
    <basic-container>
      <avue-crud ref="crud" v-model="form" v-model:page="page" :data="tableData" :permission="permissionList"
        :table-loading="tableLoading" :option="tableOption" :before-open="openPageOperation" @on-load="getPageF"
        @refresh-change="refreshChange" @row-update="handleUpdate" @row-save="handleSave" @row-del="handleDel"
        @sort-change="sortChange" @search-change="searchChange">

        <!-- 表单上传插槽 -->
        <template #contractinFile-form>
          <!-- 查看态：显示标签，点击预览 -->
          <template v-if="operationType === 'view'">
            <div v-if="contractFileList && contractFileList.length > 0">
              <el-tag
                v-for="file in contractFileList"
                :key="file.id"
                type="warning"
                size="small"
                class="file-tag"
                style="cursor: pointer; margin: 2px;"
                @click="previewContractFileByFile(file)"
              >
                {{ file.name }}
              </el-tag>
            </div>
            <span v-else class="text-gray-400">暂无文件</span>
          </template>
          <!-- 编辑/新增态：保留上传，支持点击预览 -->
          <template v-else>
            <el-upload
              v-model:file-list="contractFileList"
              action=""
              multiple
              :on-remove="deleteContractFile"
              :http-request="uploadContractFile"
              :on-preview="handleUploadPreview"
            >
              <el-button size="large" type="primary" :loading="contractUploading" class="btn-w-full">
                点击上传合同文件
              </el-button>
            </el-upload>
          </template>
        </template>

        <template #attachmentPaths-form>
          <!-- 查看态：显示标签，点击预览 -->
          <template v-if="operationType === 'view'">
            <div v-if="attachmentFileList && attachmentFileList.length > 0">
              <el-tag
                v-for="file in attachmentFileList"
                :key="file.id"
                type="success"
                size="small"
                class="file-tag"
                style="cursor: pointer; margin: 2px;"
                @click="previewAttachmentFileByFile(file)"
              >
                {{ file.name }}
              </el-tag>
            </div>
            <span v-else class="text-gray-400">暂无附件</span>
          </template>
          <!-- 编辑/新增态：保留上传，支持点击预览 -->
          <template v-else>
            <el-upload
              v-model:file-list="attachmentFileList"
              action=""
              multiple
              :on-remove="deleteAttachmentFile"
              :http-request="uploadAttachmentFile"
              :on-preview="handleUploadPreview"
            >
              <el-button size="large" type="primary" :loading="attachmentUploading" class="btn-w-full">
                点击上传关联附件
              </el-button>
            </el-upload>
          </template>
        </template>

        <!-- 新增：表格展示插槽 -->
        <template #contractinFile="{ row }">
          <div v-if="row.contractinFile && row.contractinFile.length > 0">
            <el-tag type="warning" size="small" class="file-tag"
              @click="downloadContractFile(parseFileIds(row.contractinFile))" style="cursor: pointer; margin: 2px;">
              <el-icon>
                <Download />
              </el-icon>
              合同文件 ({{ parseFileIds(row.contractinFile).length }}个)
            </el-tag>
          </div>
          <span v-else class="text-gray-400">暂无文件</span>
        </template>

        <template #attachmentPaths="{ row }">
          <div v-if="row.attachmentPaths && row.attachmentPaths.length > 0">
            <el-tag type="success" size="small" class="file-tag"
              @click="downloadAttachmentFile(parseFileIds(row.attachmentPaths))" style="cursor: pointer; margin: 2px;">
              <el-icon>
                <Download />
              </el-icon>
              合同附件 ({{ parseFileIds(row.attachmentPaths).length }}个)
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
 * CRM合同信息表列表页面
 */
import { computed, getCurrentInstance, reactive, toRefs, watch } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  downloadAttachmentFile as downloadAttachmentFileApi, // 新增下载关联附件
  downloadContractFile as downloadContractFileApi,
  downloadZip, // 新增导入
  type ObjVO
} from "@/api/crm/contractinfo";
import { tableOption } from "@/const/crud/crm/contractinfo";
import { importFile, delObj as delAttachFile, getListByIds } from "@/api/upms/attachfiles"; // 新增getListByIds
import download from "@/utils/gcbd-download";
import { Download } from "@element-plus/icons-vue";
import { useFile } from "@/hooks/web/useFile";

export default {
  name: "contractinfo",
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      contractFileList: [],
      contractUploading: false,
      // 新增 attachmentPaths 相关状态
      attachmentFileList: [],
      attachmentUploading: false,
      operationType: "", // 新增：操作类型
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      tableOption: tableOption
    });

    const { previewFile, FILE_CONST } = useFile();
    const { openPreviewModal } = previewFile();

    // 添加上传成功处理函数
    const uploadContractFile = async ({ file }) => {
      try {
        data.contractUploading = true;
        const formData = new FormData();
        formData.set("file", file);
        formData.set("systemName", "crm");
        formData.set("dir", "contract/contractinFile/");
        formData.set("fileType", "4"); // 合同文件类型
        formData.set("description", "合同文件");

        // 这里需要导入 attachFiles 的上传 API
        let res = await importFile(file, "4", "合同文件");
        if (res.data) {
          data.contractFileList.push({
            name: file.name,
            id: res.data.id || res.data
          });
          proxy.$message.success("上传成功");
        }
      } finally {
        data.contractUploading = false;
      }
    };

    // 添加删除文件处理函数
    const deleteContractFile = (file) => {
      console.log("deleteContractFile", file);
      // 调用删除附件的 API
      delAttachFile(file.id).then(res => {
        proxy.$message.warning("文件删除成功");
      });
    };

    // 监听 paymentTerms 数组的变化，自动重新编号
    watch(
      () => data.form.paymentTerms,
      (newVal) => {
        if (newVal && Array.isArray(newVal)) {
          newVal.forEach((item, index) => {
            // 重新设置付款阶段名称
            item.paymentStage = `付款阶段${index + 1}`;
          });
        }
      },
      {
        deep: true, // 深度监听数组内部变化
        immediate: false // 不立即执行，避免初始化时覆盖已有数据
      }
    );

    // 监听上传状态，过滤无效文件
    watch(
      () => data.contractUploading,
      (newV, oldV) => {
        data.contractFileList = data.contractFileList.filter(item => item.id);
      }
    );

    // 监听 attachmentPaths 上传状态，过滤无效文件
    watch(
      () => data.attachmentUploading,
      (newV, oldV) => {
        data.attachmentFileList = data.attachmentFileList.filter(item => item.id);
      }
    );

    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["crm:contractinfo:add"] ? true : false,
        delBtn: permissions["crm:contractinfo:del"] ? true : false,
        editBtn: permissions["crm:contractinfo:edit"] ? true : false,
        viewBtn: permissions["crm:contractinfo:get"] ? true : false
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
    // 新增 attachmentPaths 上传成功处理函数
    const uploadAttachmentFile = async ({ file }) => {
      try {
        data.attachmentUploading = true;
        const formData = new FormData();
        formData.set("file", file);
        formData.set("systemName", "crm");
        formData.set("dir", "contract/attachmentPaths/");
        formData.set("fileType", "4"); // 合同附加信息类型
        formData.set("description", "合同附加信息");

        let res = await importFile(file, "4", "合同附加信息");
        if (res.data) {
          data.attachmentFileList.push({
            name: file.name,
            id: res.data.id || res.data
          });
          proxy.$message.success("附件上传成功");
        }
      } finally {
        data.attachmentUploading = false;
      }
    };

    // 新增 attachmentPaths 删除文件处理函数
    const deleteAttachmentFile = (file) => {
      console.log("deleteAttachmentFile", file);
      // 调用删除附件的 API
      delAttachFile(file.id).then(res => {
        proxy.$message.warning("附件删除成功");
      });
    };

    /**
     * 修改
     * @param row
     */
    function handleUpdate(row: ObjVO, index, done, loading) {
      if (data.contractFileList.length) {
        row.contractinFile = [data.contractFileList.map(item => item.id)?.join(",")];
      }
      // 新增 attachmentPaths 处理
      if (data.attachmentFileList.length) {
        row.attachmentPaths = [data.attachmentFileList.map(item => item.id)?.join(",")];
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
      if (data.contractFileList.length) {
        row.contractinFile = [data.contractFileList.map(item => item.id)?.join(",")];
      }
      // 新增 attachmentPaths 处理
      if (data.attachmentFileList.length) {
        row.attachmentPaths = [data.attachmentFileList.map(item => item.id)?.join(",")];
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

      // 处理日期范围搜索参数转换
      if (params.signDate && Array.isArray(params.signDate) && params.signDate.length === 2) {
        params.beginSignDate = params.signDate[0];
        params.endSignDate = params.signDate[1];
        delete params.signDate; // 删除原始的signDate参数
      }

      // 处理移交市场部时间范围搜索参数转换
      if (params.handoverDate && Array.isArray(params.handoverDate) && params.handoverDate.length === 2) {
        params.beginHandoverDate = params.handoverDate[0];
        params.endHandoverDate = params.handoverDate[1];
        delete params.handoverDate; // 删除原始的handoverDate参数
      }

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

    const parseFileIds = (fileData) => {
      if (!fileData) return [];
      if (Array.isArray(fileData)) {
        // 如果是数组，需要处理两种情况：
        // 1. 数组中每个元素都是文件ID：["id1", "id2"]
        // 2. 数组中第一个元素是逗号分隔的字符串：["id1,id2"]
        if (fileData.length > 1) {
          // 情况1：数组中有多个元素，每个都是文件ID
          return fileData.filter(id => id && id.trim());
        } else {
          // 情况2：数组中只有一个元素，可能是逗号分隔的字符串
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

    // 下载合同文件
    const downloadContractFile = async (fileIds) => {
      try {
        proxy.$message.info('正在准备下载文件...');

        // 统一处理参数：如果是字符串则转为数组
        const idsArray = Array.isArray(fileIds) ? fileIds : [fileIds];

        let response;
        console.log('idsArray', idsArray);
        if (idsArray.length === 1) {
          // 单个文件使用 downloadContractFile 方法
          response = await downloadAttachmentFileApi(idsArray[0]);
        } else {
          // 多个文件使用 downloadZip 方法，ids参数为逗号分隔的字符串
          const idsString = idsArray.join(',');
          response = await downloadZip(idsString, 'crm');
        }

        if (response && response.data) {
          // 从响应头中获取文件名
          let fileName = 'download';

          // 如果是多个文件下载，使用自定义的压缩包名格式
          if (idsArray.length > 1) {
            const now = new Date();
            const timestamp = now.getFullYear().toString() +
              (now.getMonth() + 1).toString().padStart(2, '0') +
              now.getDate().toString().padStart(2, '0') +
              now.getHours().toString().padStart(2, '0') +
              now.getMinutes().toString().padStart(2, '0') +
              now.getSeconds().toString().padStart(2, '0');
            fileName = `文件压缩包-${timestamp}.zip`;
          } else {
            // 单个文件仍然从响应头获取文件名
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
                // 尝试解析 filename= 格式
                const normalMatch = contentDisposition.match(/filename=([^;]+)/);
                if (normalMatch) {
                  fileName = normalMatch[1].replace(/"/g, '');
                  // 尝试不同的解码方式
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

          // 清理文件名中的非法字符
          fileName = fileName.replace(/[<>:"/\\|?*]/g, '_');

          // 如果是多个文件且没有扩展名，默认为zip（这个逻辑现在已经在上面处理了）
          if (idsArray.length > 1 && !fileName.includes('.')) {
            fileName += '.zip';
          }

          // 创建Blob并下载
          const blob = new Blob([response.data], {
            type: response.headers?.['content-type'] || 'application/octet-stream'
          });

          // 兼容不同浏览器的下载方式
          if (window.navigator && (window.navigator as any).msSaveOrOpenBlob) {
            // IE浏览器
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
      } catch (error: any) {
        console.error('下载文件失败:', error);
        proxy.$message.error('下载失败：' + (error.message || '未知错误'));
      }
    };

    // 下载附件文件
    const downloadAttachmentFile = async (fileIds) => {
      try {
        proxy.$message.info('正在准备下载文件...');

        // 统一处理参数：如果是字符串则转为数组
        const idsArray = Array.isArray(fileIds) ? fileIds : [fileIds];

        let response;
        if (idsArray.length === 1) {
          // 单个文件使用 downloadAttachmentFile 方法
          response = await downloadAttachmentFileApi(idsArray[0]);
        } else {
          // 多个文件使用 downloadZip 方法，ids参数为逗号分隔的字符串
          const idsString = idsArray.join(',');
          response = await downloadZip(idsString, 'crm');
        }

        if (response && response.data) {
          // 从响应头中获取文件名
          let fileName = 'download';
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
              // 尝试解析 filename= 格式
              const normalMatch = contentDisposition.match(/filename=([^;]+)/);
              if (normalMatch) {
                fileName = normalMatch[1].replace(/"/g, '');
                // 尝试不同的解码方式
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

          // 清理文件名中的非法字符
          fileName = fileName.replace(/[<>:"/\\|?*]/g, '_');

          // 如果是多个文件且没有扩展名，默认为zip
          if (idsArray.length > 1 && !fileName.includes('.')) {
            fileName += '.zip';
          }

          // 创建Blob并下载
          const blob = new Blob([response.data], {
            type: response.headers?.['content-type'] || 'application/octet-stream'
          });

          // 兼容不同浏览器的下载方式
          if (window.navigator && (window.navigator as any).msSaveOrOpenBlob) {
            // IE浏览器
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
      } catch (error: any) {
        console.error('下载文件失败:', error);
        proxy.$message.error('下载失败：' + (error.message || '未知错误'));
      }
    };

    function setContractFileList(fileList) {
      fileList.forEach(async fileId => {
        const res = await getObj(fileId); // 这里应该用getListByIds，但先用单个获取
        if (res.data) {
          data.contractFileList.push({
            name: res?.data?.name,
            id: res?.data?.id,
            type: res.data.type
          });
        }
      });
    }

    function setAttachmentFileList(fileList) {
      fileList.forEach(async fileId => {
        const res = await getObj(fileId); // 这里应该用getListByIds，但先用单个获取
        if (res.data) {
          data.attachmentFileList.push({
            name: res?.data?.name,
            id: res?.data?.id,
            type: res.data.type
          });
        }
      });
    }

    // 新增：参考sysmessage的批量获取文件信息方法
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

    // 新增：参考sysmessage的openPageOperation方法
    function openPageOperation(done, type, row) {
      data.operationType = type;
      data.contractFileList = [];
      data.attachmentFileList = [];

      if (data.operationType == "add") {
        // 新增时清空文件列表
      } else if (data.operationType == "edit" || data.operationType == "view") {
        // 编辑或查看时加载文件信息
        if (data.form.contractinFile) {
          const contractFileIds = parseFileIds(data.form.contractinFile);
          if (contractFileIds.length > 0) {
            // 使用批量获取文件信息
            getFileInfoByIds(contractFileIds).then(files => {
              data.contractFileList = files.map(file => ({
                name: file.name,
                id: file.id,
                type: file.type
              }));
            });
          }
        }

        if (data.form.attachmentPaths) {
          const attachmentFileIds = parseFileIds(data.form.attachmentPaths);
          if (attachmentFileIds.length > 0) {
            // 使用批量获取文件信息
            getFileInfoByIds(attachmentFileIds).then(files => {
              data.attachmentFileList = files.map(file => ({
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

    // 查看态标签点击：按文件对象预览（合同文件）
    const previewContractFileByFile = (file: any) => {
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

    // 查看态标签点击：按文件对象预览（关联附件）
    const previewAttachmentFileByFile = (file: any) => {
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
    const handleUploadPreview = (file: any) => {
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
      uploadContractFile,
      deleteContractFile,
      // 新增返回的方法
      uploadAttachmentFile,
      deleteAttachmentFile,
      parseFileIds,
      downloadAttachmentFile,
      downloadContractFile,
      // 新增返回的方法
      openPageOperation,
      getFileInfoByIds,
      previewContractFileByFile,
      previewAttachmentFileByFile,
      handleUploadPreview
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
