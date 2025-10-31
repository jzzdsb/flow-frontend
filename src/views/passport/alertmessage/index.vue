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
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @search-change="searchChange"
      >
        <template #menu="{ row, index, size }">
          <el-button
            icon="el-icon-view"
            text
            :size="size"
            type="primary"
            @click="rowView(row, index)"
            >查 看</el-button
          >
        </template>
      </avue-crud>
    </basic-container>
    <el-dialog v-model="dialogTableVisible" title="查看" width="60%">
      <table class="horizon-table">
        <tbody>
          <tr>
            <th>风险类型：</th>
            <td>{{ rowlist.$riskType }}</td>
            <th>预警时间：</th>
            <td>{{ rowlist.warningTime }}</td>
          </tr>
          <tr>
            <th>监管企业：</th>
            <td>{{ rowlist.$orgId }}</td>
            <th>所属国资集团：</th>
            <td>{{ rowlist.$gzOrgId }}</td>
          </tr>
          <tr>
            <th>预警级别：</th>
            <td>{{ rowlist.$warningLevel }}</td>
            <th>风险预警事项：</th>
            <td>{{ rowlist.$riskMatter }}</td>
          </tr>
          <tr>
            <th>风险描述：</th>
            <td colspan="3">{{ rowlist.riskContent }}</td>
          </tr>
          <tr>
            <th>预警分析：</th>
            <td colspan="3" v-html="formatContent(rowlist.warningAnalyse)" />
          </tr>
        </tbody>
      </table>
    </el-dialog>
  </div>
</template>
<script lang="ts">
/**
 * 预警信息表，用于存储各类预警信息列表页面
 */
import {
  getCurrentInstance,
  reactive,
  toRefs,
  ref,
  onMounted,
  computed
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { getPage, type ObjVO } from "@/api/passport/alertmessage";
import { tableOption } from "@/const/crud/passport/alertmessage";

export default {
  name: "alertmessage",
  setup() {
    const { proxy } = getCurrentInstance();
    const rowlist = ref({
      $orgId: "",
      $riskMatter: "",
      $riskType: "",
      $warningLevel: "",
      $gzOrgId: "",
      riskContent: "",
      warningAnalyse: "",
      warningTime: ""
    });
    onMounted(() => {
      getPageF(data.page);
    });
    const data = reactive({
      dialogTableVisible: false,
      form: {} as ObjVO,
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 10 // 每页显示多少条
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        viewBtn: permissions["passport:alertmessage:get"] ? true : false
      };
    });
    /**
     * 分页加载数据
     */
    function getPageF(
      page: {
        total: number;
        currentPage: number;
        pageSize: number;
      },
      params?: any
    ) {
      data.tableLoading = true;
      getPage(
        filterForm({
          current: page.currentPage,
          size: page.pageSize,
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
     * 刷新
     */
    function refreshChange() {
      getPageF(data.page);
    }
    function rowView(row, index) {
      data.dialogTableVisible = true;
      rowlist.value = row;
    }
    // ... existing code ...
    function formatContent(content: string) {
      // 直接将换行符替换为<br>标签
      return content
        ? content.replaceAll("\\n", "<br>").replaceAll("\r\n", "")
        : "";
    }
    // ... existing code ...
    return {
      ...toRefs(data),
      permissions,
      permissionList,
      getPageF,
      searchChange,
      refreshChange,
      rowView,
      rowlist,
      formatContent
    };
  }
};
</script>

<style lang="scss" scoped>
.horizon-table {
  border-collapse: collapse;
  width: 100%;
  table-layout: fixed; // 添加这行，让表格使用固定布局
}

.horizon-table th,
.horizon-table td {
  border: 1px solid #ddd;
  padding: 8px;
  word-wrap: break-word; // 确保长内容可以换行
}

.horizon-table th {
  text-align: left;
  background: #f5f5f5;
  width: 120px; // 固定宽度
}

// 针对普通td设置占据剩余空间
.horizon-table td {
  width: auto; // 自动占据剩余空间
}

// 特别处理风险描述和预警分析的跨列td
.horizon-table td[colspan="3"] {
  width: auto;
}
</style>
