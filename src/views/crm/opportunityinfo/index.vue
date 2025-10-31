<template>
  <div>
    <basic-container>
      <avue-crud
        v-show="!hideTable"
        ref="crudRef"
        v-model="form"
        v-model:page="page"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        :option="tableOption"
        :before-open="handleBeforeOpen"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
        @row-add="handleRowAdd"
      >
        <!-- 自定义操作按钮：编辑 / 删除 / 跟进商机（审批中置灰） -->
        <template #menu="{ size, row, index }">
          <el-button
            v-if="permissions['crm:opportunityinfo:edit']"
            :text="true"
            :size="size"
            type="primary"
            :disabled="row.processStatus === 'ACTIVE'"
            @click="$refs.crudRef.rowEdit(row, index)"
          >
            编辑
          </el-button>
          <el-button
            v-if="permissions['crm:opportunityinfo:del']"
            :text="true"
            :size="size"
            type="primary"
            :disabled="row.processStatus === 'ACTIVE'"
            @click="$refs.crudRef.rowDel(row, index)"
          >
            删除
          </el-button>
          <el-button
            type="primary"
            link
            :disabled="row.processStatus === 'ACTIVE'"
            @click="handleFollowUp(row)"
          >
            <el-icon><ChatLineRound /></el-icon>
            跟进商机
          </el-button>
          <el-button
            v-if="row.processInstanceId"
            type="primary"
            link
            @click="handleApprovalDetail(row)"
          >
            <el-icon><Document /></el-icon>
            审批详情
          </el-button>
        </template>
        <template #productDetails-form="{ disabled }">
          <ProductTableEditor
            v-model="form.productDetails"
            :disabled="disabled"
          />
        </template>
      </avue-crud>
    </basic-container>

    <!-- 跟进弹窗组件 -->
    <FollowUpDialog
      v-model:visible="followUpDialogVisible"
      :opportunity-id="currentOpportunityId"
      :opportunity-name="currentOpportunityName"
    />

    <!-- 审批详情抽屉组件 -->
    <ReviewDrawer ref="reviewDrawerRef" />
  </div>
</template>

<script lang="ts">
/**
 * CRM商机信息表列表页面
 */
import {
  computed,
  getCurrentInstance,
  reactive,
  toRefs,
  ref,
  nextTick,
  onMounted
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { useUserStoreHook } from "@/store/modules/user";
import { getUserInfo } from "@/utils/auth";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  downloadTemplate,
  importFile,
  type ObjVO,
  checkName // 新增导入
} from "@/api/crm/opportunityinfo";
import {
  tableOption,
  approvalDetailBtnOption
} from "@/const/crud/crm/opportunityinfo";
import FollowUpDialog from "./FollowUpDialog.vue";
import ProductTableEditor from "@/components/crm/ProductTableEditor.vue";
import ReviewDrawer from "@/views/upms/workflow/components/review-drawer.vue";
import { useRouter, useRoute } from "vue-router";

export default {
  name: "opportunityinfo",
  components: {
    FollowUpDialog,
    ProductTableEditor,
    ReviewDrawer
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const router = useRouter();
    const route = useRoute();
    const uploadRef = ref();
    const userStore = useUserStoreHook();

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
      downloadLoading: false,
      importLoading: false,
      tableOption: { ...tableOption }, // 使用展开运算符创建副本
      // 跟进弹窗相关状态
      followUpDialogVisible: false,
      currentOpportunityId: "",
      currentOpportunityName: "",
      companyId: "",
      customerId: "",
      // 控制表格显示/隐藏
      hideTable: false
    });
    // 若通过审核抽屉 iframe 带 autoView=1 进入，则在首屏渲染前就隐藏列表，避免先显示列表再进入详情的闪烁
    const initId = route.query?.id as string;
    const initAutoView = route.query?.autoView as string;
    if (initId && initAutoView === "1") {
      data.hideTable = true;
      // 在首屏前同步调整弹窗关闭控制，保持与审核表单进入一致
      data.tableOption.dialogCloseBtn = false; // 隐藏弹窗右上角关闭按钮
      data.tableOption.dialogEscape = false; // 禁用ESC键关闭弹窗
      data.tableOption.closeOnClickModal = false; // 禁用点击遮罩层关闭弹窗
    }
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["crm:opportunityinfo:add"] ? true : false,
        delBtn: permissions["crm:opportunityinfo:del"] ? true : false,
        editBtn: permissions["crm:opportunityinfo:edit"] ? true : false,
        viewBtn: permissions["crm:opportunityinfo:get"] ? true : false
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
     * 检查项目进展状态并处理跳转
     */
    function checkProjectProgressAndRedirect(row: ObjVO) {
      // 项目进展为3表示"招投标阶段"
      if (row.projectProgress === "3") {
        // 跳转到项目投标页面，并传递商机信息，同时自动打开新增弹窗
        router.push({
          path: "/opportunmanager/projectbidding",
          query: {
            action: "add",
            opportunityId: row.id,
            hasOpportunity: "1", // 标识有关联商机
            opportunityName: row.opportunityName,
            autoAdd: "true" // 自动打开新增弹窗
          }
        });
      }
    }

    /**
     * 校验商机名称是否唯一
     * 编辑模式时传入 excludeId 以排除当前记录
     */
    async function isOpportunityNameUnique(
      name: string,
      excludeId?: string
    ): Promise<boolean> {
      if (!name || !name.trim()) return true;
      try {
        const resp = await checkName({
          name: name.trim(),
          excludeId
        });
        // 接口返回为 number 或 boolean，直接判断是否已存在
        const exists = typeof resp === "number" ? resp > 0 : Boolean(resp);
        return !exists;
      } catch (e) {
        proxy.$message({
          showClose: true,
          message: "商机名称校验失败，请稍后重试",
          type: "error"
        });
        return false;
      }
    }

    /**
     * 修改
     * @param row
     */
    async function handleUpdate(row: ObjVO, index, done, loading) {
      // 先校验商机名称唯一性（编辑模式带 excludeId）
      const ok = await isOpportunityNameUnique(row.opportunityName || "", row.id);
      if (!ok) {
        proxy.$message({
          showClose: true,
          message: "商机名称已存在，请更换名称",
          type: "error"
        });
        loading();
        return;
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

          // 检查项目进展状态并处理跳转
          checkProjectProgressAndRedirect(row);
        })
        .catch(() => {
          loading();
        });
    }

    /**
     * 保存
     */
    async function handleSave(row: ObjVO, done, loading) {
      // 先校验商机名称唯一性（新增不传 excludeId）
      const ok = await isOpportunityNameUnique(row.opportunityName || "");
      if (!ok) {
        proxy.$message({
          showClose: true,
          message: "商机名称已存在，请更换名称",
          type: "error"
        });
        loading();
        return;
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

          // 检查项目进展状态并处理跳转
          checkProjectProgressAndRedirect(row);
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
     * 下载模板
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
          link.download = "商机信息上传模板.xlsx";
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
      const isExcel =
        file.type ===
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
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
     * 生成商机编号：年月日时分秒 + 四位随机数
     */
    function generateOpportunityCode() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      const hour = String(now.getHours()).padStart(2, "0");
      const minute = String(now.getMinutes()).padStart(2, "0");
      const second = String(now.getSeconds()).padStart(2, "0");

      // 生成四位随机数
      const randomNum = String(Math.floor(Math.random() * 10000)).padStart(
        4,
        "0"
      );

      return `${year}${month}${day}${hour}${minute}${second}${randomNum}`;
    }

    /**
     * 对话框打开前处理 - 参考contractinfo的openPageOperation方法
     */
    function handleBeforeOpen(done, type, row) {
      if (type === "add") {
        // 获取当前登录用户信息
        const userInfo = getUserInfo();
        if (userInfo && userInfo.sysUser) {
          // 直接在传入的row对象上设置默认值（如果有row参数）
          if (row) {
            row.reporterId = userInfo.sysUser.id;
            row.reporterName =
              userInfo.sysUser.name || userInfo.sysUser.username;
            // 自动生成商机编号：年月日时分秒 + 四位随机数
            row.opportunityCode = generateOpportunityCode();
          }

          // 同时也设置data.form作为备用
          data.form.reporterId = userInfo.sysUser.id;
          data.form.reporterName = userInfo.sysUser.nickName;
          // 自动生成商机编号
          data.form.opportunityCode = generateOpportunityCode();
          data.form.customerId = data?.customerId;
          data.form.companyId = data?.companyId;
        }
      }

      done();
    }

    /**
     * 新增行处理 - 自动填入当前登录用户信息
     */
    function handleRowAdd(row: ObjVO, done) {
      // 获取当前登录用户信息
      const userInfo = getUserInfo();
      if (userInfo && userInfo.sysUser) {
        // 自动填入填报人ID和填报人姓名
        row.reporterId = userInfo.sysUser.id;
        row.reporterName = userInfo.sysUser.nickName;
        // 自动生成商机编号
        row.opportunityCode = generateOpportunityCode();
      }
      done();
    }

    /**
     * 处理跟进按钮点击
     */
    function handleFollowUp(row: ObjVO) {
      if (row?.processStatus === "ACTIVE") {
        proxy.$message({
          showClose: true,
          message: "审批中不可跟进",
          type: "warning"
        });
        return;
      }
      console.log("打开跟进弹窗，商机信息:", row);
      data.currentOpportunityId = row.id;
      data.currentOpportunityName = row.opportunityName || "未命名商机";
      data.followUpDialogVisible = true;
    }

    /**
     * 处理审批详情按钮点击
     */
    function handleApprovalDetail(row: ObjVO) {
      console.log("打开审批详情，商机信息:", row);
      if (row.processInstanceId) {
        reviewDrawerRef.value?.openDrawer({
          data: {
            processInstanceId: row.processInstanceId,
            processDefinitionKey: row.processDefinitionKey
          },
          drawerType: "my"
        });
      }
    }
    // 使用标准的 ref 替代 useTemplateRef，避免类型诊断问题
    const crudRef = ref<any>();
    const reviewDrawerRef = ref<InstanceType<typeof ReviewDrawer> | null>(null);
    async function openReviewModal(id: string) {
      const result = await getObj(id);
      if (result?.data) {
        setTimeout(() => {
          nextTick(() => {
            crudRef.value?.rowView(result.data, 1);
          });
        }, 200);
      }
    }

    onMounted(() => {
      const id = route.query?.id as string;
      const autoView = route.query?.autoView as string;

      if (id) {
        // 打开详情视图（若 autoView=1，列表已在首屏前隐藏，避免闪烁）
        openReviewModal(id);
      }
      // 客户id
      const customerId = route.query?.customerId as string;
      const companyId = route.query?.companyId as string;
      if (customerId) {
        data.page.currentPage = 1;
        getPageF(data.page, { customerId });
        data.companyId = companyId;
        data.customerId = customerId;
      }
    });
    return {
      ...toRefs(data),
      uploadRef,
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      handleRowAdd,
      handleBeforeOpen,
      generateOpportunityCode,
      handleFollowUp, // 添加跟进处理方法
      handleApprovalDetail, // 添加审批详情处理方法
      searchChange,
      sortChange,
      refreshChange,
      handleDownloadTemplate,
      handleBeforeUpload,
      handleFileImport,
      crudRef,
      reviewDrawerRef,
      approvalDetailBtnOption
    };
  }
};
</script>

<style lang="scss" scoped></style>
