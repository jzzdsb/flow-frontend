<template>
  <div>
    <basic-container>
      <avue-crud ref="crud" v-model="form" v-model:page="page" v-model:search="paramsSearch" :data="tableData"
        :permission="permissionList" :table-loading="tableLoading" :option="tableOption" @on-load="getPageF"
        @refresh-change="refreshChange" @row-update="handleUpdate" @row-save="handleSave" @row-del="handleDel"
        @sort-change="sortChange" @search-change="searchChange">
        <template #menu="{ size, row }">
          <el-button type="text" :size="size" icon="el-icon-position" @click="handleJump(row, 'customer')">
            拜访
          </el-button>
          <el-button type="text" :size="size" icon="el-icon-position" @click="handleJump(row, 'opportunity')">
            商机
          </el-button>
          <el-button type="text" :size="size" icon="el-icon-document" @click="openCustomerProfile(row)">
            用户画像
          </el-button>
        </template>
      </avue-crud>

      <!-- 用户画像弹窗 -->
      <el-dialog
        v-model="profileDialogVisible"
        title="用户画像"
        :fullscreen="true"
        :z-index="9999"
        append-to-body
      >
        <div v-if="profileLoading" style="padding: 12px;">
          <el-skeleton :rows="8" animated />
        </div>
        <div v-else>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="客户名称">{{ profileData?.customerName || '-' }}</el-descriptions-item>
            <el-descriptions-item label="性别">{{ formatGender(profileData?.gender) }}</el-descriptions-item>
            <el-descriptions-item label="手机">{{ profileData?.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="微信">{{ profileData?.wechat || '-' }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ profileData?.email || '-' }}</el-descriptions-item>
            <el-descriptions-item label="地址">{{ profileData?.address || '-' }}</el-descriptions-item>
            <el-descriptions-item label="部门">{{ profileData?.department || '-' }}</el-descriptions-item>
            <el-descriptions-item label="职位">{{ profileData?.position || '-' }}</el-descriptions-item>
            <el-descriptions-item label="客户类型">{{ formatCustomerType(profileData?.customerType)
              }}</el-descriptions-item>
            <el-descriptions-item label="客户级别">{{ formatCustomerLevel(profileData?.customerLevel)
              }}</el-descriptions-item>
          </el-descriptions>

          <el-divider>拜访信息</el-divider>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="最近拜访时间">{{ profileData?.lastVisitTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="累计拜访次数">{{ profileData?.totalVisits ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="拜访状态统计">
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <el-tag v-for="(count, status) in profileData?.visitStatusCounts || {}" :key="status"
                  :type="getVisitStatusTagType(status)" size="small" style="width: fit-content;">
                  {{ formatVisitStatus(status) }}({{ count }})
                </el-tag>
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="最近拜访">
              <div v-if="profileData?.lastVisit">
                <div>时间：{{ profileData.lastVisit.visitTime || '-' }}</div>
                <div>人员：{{ profileData.lastVisit.visitStaff || '-' }}</div>
                <div>状态：{{ formatVisitStatus(profileData.lastVisit.status) }}</div>
              </div>
              <span v-else>暂无</span>
            </el-descriptions-item>
          </el-descriptions>

          <el-divider>商机信息</el-divider>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="商机数量">{{ profileData?.opportunityCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="总金额（万元）">{{ profileData?.totalOpportunityAmount ?? '-'
            }}</el-descriptions-item>
            <el-descriptions-item label="商机分级统计">
              <el-space wrap>
                <el-tag v-for="(count, status) in profileData?.opportunityLevelCounts || {}" :key="status"
                  type="success" size="small">
                  {{ formatOpportunityLevel(status) }}({{ count }})
                </el-tag>
              </el-space>
            </el-descriptions-item>
            <el-descriptions-item label="项目进度统计">
              <el-space wrap>
                <el-tag v-for="(count, progress) in profileData?.projectProgressCounts || {}" :key="progress"
                  type="warning" size="small">
                  {{ formatVisitStatus(progress) }}({{ count }})
                </el-tag>
              </el-space>
            </el-descriptions-item>
            <el-descriptions-item label="重点项目数">{{ profileData?.keyProjectCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="最新商机">
              <div v-if="profileData?.latestOpportunity">
                <div>编号：{{ profileData.latestOpportunity.opportunityCode || '-' }}</div>
                <div>名称：{{ profileData.latestOpportunity.opportunityName || '-' }}</div>
                <div>金额(万元)：{{ profileData.latestOpportunity.opportunityAmount ?? '-' }}</div>
                <div>项目进度：{{ formatProjectProgress(profileData.latestOpportunity.projectProgress) }}</div>
              </div>
              <span v-else>暂无</span>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        <template #footer>
          <el-button size="small" @click="profileDialogVisible = false">关闭</el-button>
        </template>
      </el-dialog>
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * CRM客户信息表列表页面
 */
import { computed, getCurrentInstance, onMounted, reactive, toRefs, ref } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  getObj,
  addObj,
  putObj,
  delObj,
  getCustomerProfile,
  type ObjVO
} from "@/api/crm/customerinfo";
import { tableOption } from "@/const/crud/crm/customerinfo";
import { remote } from "@/api/upms/dict";

import { useRoute, useRouter } from "vue-router";

export default {
  name: "customerinfo",
  setup() {
    const route = useRoute();
    const router = useRouter();
    // 处理路由参数
    const customerId = route.query.customerId;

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
      paramsSearch: {
        customerId: customerId || "" // 将路由参数customerId设置到reactive中
      } as ObjVO,
      tableLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["crm:customerinfo:add"] ? true : false,
        delBtn: permissions["crm:customerinfo:del"] ? true : false,
        editBtn: permissions["crm:customerinfo:edit"] ? true : false,
        viewBtn: permissions["crm:customerinfo:get"] ? true : false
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
     * 跳转客户拜访或者商机
     */
    function handleJump(row: ObjVO, type: string) {
      const pageMap = {
        customer: "/crm/customermanager/customervisittracking",
        opportunity: "/crm/opportunmanager/opportunityinfo"
      };
      if (pageMap[type]) {
        router.push({
          path: pageMap[type],
          query: {
            customerId: row.id,
            companyId: row.companyId
          }
        });
      }
    }

    // 用户画像相关变量和方法
    const profileDialogVisible = ref(false);
    const profileLoading = ref(false);
    const profileData = ref<any>(null);
    const genderDict = ref<any[]>([]);
    const visitStatusDict = ref<any[]>([]);
    const customerTypeDict = ref<any[]>([]);
    const customerLevelDict = ref<any[]>([]);
    const projectProgressDict = ref<any[]>([]);
    const opportunityLevelDict = ref<any[]>([]);

    /**
     * 获取性别字典数据
     */
    const loadGenderDict = async () => {
      try {
        const res = await remote('wx_sex');
        if (res?.data) {
          genderDict.value = res.data;
        }
      } catch (error) {
        console.error('获取性别字典失败:', error);
      }
    };

    /**
 * 获取拜访状态字典数据
 */
    const loadOpportunityLevelDict = async () => {
      try {
        const res = await remote('opportunity_level');
        if (res?.data) {
          opportunityLevelDict.value = res.data;
        }
      } catch (error) {
        console.error('获取商机级别字典失败:', error);
      }
    };

    /**
     * 获取拜访状态字典数据
     */
    const loadVisitStatusDict = async () => {
      try {
        const res = await remote('visit_status');
        if (res?.data) {
          visitStatusDict.value = res.data;
        }
      } catch (error) {
        console.error('获取拜访状态字典失败:', error);
      }
    };

    /**
     * 获取客户类型字典数据
     */
    const loadCustomerTypeDict = async () => {
      try {
        const res = await remote('customer_type');
        if (res?.data) {
          customerTypeDict.value = res.data;
        }
      } catch (error) {
        console.error('获取客户类型字典失败:', error);
      }
    };

    /**
     * 获取客户级别字典数据
     */
    const loadCustomerLevelDict = async () => {
      try {
        const res = await remote('customer_level');
        if (res?.data) {
          customerLevelDict.value = res.data;
        }
      } catch (error) {
        console.error('获取客户级别字典失败:', error);
      }
    };

    /**
     * 获取项目进度字典数据
     */
    const loadProjectProgressDict = async () => {
      try {
        const res = await remote('project_progress');
        if (res?.data) {
          projectProgressDict.value = res.data;
        }
      } catch (error) {
        console.error('获取项目进度字典失败:', error);
      }
    };

    /**
     * 格式化性别显示
     */
    const formatGender = (g: string | number | undefined) => {
      if (!genderDict.value.length) return "-";
      const genderItem = genderDict.value.find(item => item.value === String(g ?? "0"));
      return genderItem?.label || "-";
    };

    /**
     * 格式化拜访状态显示
     */
    const formatVisitStatus = (s: string | number | undefined) => {
      if (!visitStatusDict.value.length) return `状态${s ?? "-"}`;
      const statusItem = visitStatusDict.value.find(item => item.value === String(s ?? ""));
      return statusItem?.label || `状态${s ?? "-"}`;
    };

    /**
 * 格式化商机分级显示
 */
    const formatOpportunityLevel = (s: string | number | undefined) => {
      if (!opportunityLevelDict.value.length) return `${s ?? "-"}`;
      const statusItem = opportunityLevelDict.value.find(item => item.value === String(s ?? ""));
      return statusItem?.label || `${s ?? "-"}`;
    };

    /**
     * 获取拜访状态标签类型（颜色）
     */
    const getVisitStatusTagType = (status: string | number | undefined) => {
      const statusValue = String(status ?? "");
      switch (statusValue) {
        case "0":
          return "info";     // 灰色
        case "1":
          return "warning";  // 黄色
        case "2":
          return "success";  // 绿色
        case "3":
          return "danger";   // 红色
        default:
          return "info";     // 默认灰色
      }
    };

    /**
     * 格式化客户类型显示
     */
    const formatCustomerType = (type: string | number | undefined) => {
      if (!customerTypeDict.value.length) return "-";
      const typeItem = customerTypeDict.value.find(item => item.value === String(type ?? ""));
      return typeItem?.label || "-";
    };

    /**
     * 格式化客户级别显示
     */
    const formatCustomerLevel = (level: string | number | undefined) => {
      if (!customerLevelDict.value.length) return "-";
      const levelItem = customerLevelDict.value.find(item => item.value === String(level ?? ""));
      return levelItem?.label || "-";
    };

    /**
     * 格式化项目进度显示
     */
    const formatProjectProgress = (progress: string | number | undefined) => {
      if (!projectProgressDict.value.length) return "-";
      const levelItem = projectProgressDict.value.find(item => item.value === String(progress ?? ""));
      return levelItem?.label || "-";
    };

    /**
     * 打开用户画像弹窗
     */
    async function openCustomerProfile(row: ObjVO) {
      profileDialogVisible.value = true;
      profileLoading.value = true;
      try {
        const res = await getCustomerProfile(row.id as string);
        profileData.value = res?.data ?? null;
      } catch (e) {
        proxy.$message({
          showClose: true,
          message: "获取用户画像失败",
          type: "error"
        });
      } finally {
        profileLoading.value = false;
      }
    }

    onMounted(() => {
      const visitTimeFilter = route.query?.visitTimeFilter as string;
      if (visitTimeFilter) {
        data.paramsSearch.visitTimeFilter = visitTimeFilter;
        getPageF(data.page, data.paramsSearch);
      }
      // 加载字典数据
      loadGenderDict();
      loadOpportunityLevelDict();
      loadVisitStatusDict();
      loadCustomerTypeDict();
      loadCustomerLevelDict();
      loadProjectProgressDict();
    });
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
      handleJump,
      openCustomerProfile,
      profileDialogVisible,
      profileLoading,
      profileData,
      genderDict,
      visitStatusDict,
      opportunityLevelDict,
      customerTypeDict,
      customerLevelDict,
      loadGenderDict,
      loadVisitStatusDict,
      loadOpportunityLevelDict,
      loadCustomerTypeDict,
      loadCustomerLevelDict,
      loadProjectProgressDict,
      formatGender,
      formatVisitStatus,
      formatOpportunityLevel,
      getVisitStatusTagType,
      formatCustomerType,
      formatCustomerLevel,
      formatProjectProgress,

      projectProgressDict
    };
  }
};
</script>

<style lang="scss" scoped></style>
