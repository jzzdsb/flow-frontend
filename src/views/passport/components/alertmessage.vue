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
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
/**
 * 预警信息表，用于存储各类预警信息列表页面
 */
import { computed, getCurrentInstance, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  type ObjVO,
  category,
  matter
} from "@/api/passport/alertmessage";
import { tableOption } from "@/const/crud/passport/riskwing";

export default {
  name: "alertmessage",
  props: {
    riskMatter: {
      type: String,
      default: "1"
    }
  },
  setup(props) {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {} as ObjVO,
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 10, // 每页显示多少条
        riskMatter: props.riskMatter
      },
      paramsSearch: {} as ObjVO,
      tableLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["passport:alertmessage:add"] ? true : false,
        delBtn: permissions["passport:alertmessage:edit"] ? true : false,
        editBtn: permissions["passport:alertmessage:del"] ? true : false,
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
        riskMatter: string;
      },
      params?: any
    ) {
      data.tableLoading = true;
      getPage(
        filterForm({
          current: page.currentPage,
          size: page.pageSize,
          riskMatter: page.riskMatter,
          ...params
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

    return {
      ...toRefs(data),
      permissions,
      permissionList,
      getPageF,
      searchChange,
      refreshChange
    };
  }
};
</script>

<style lang="scss" scoped></style>
{"id":"019874584fe2ec3fc095d0c87b4a677b","object":"chat.completion.chunk","created":1754298601,"model":"deepseek-ai/DeepSeek-V3","choices":[{"index":0,"message":{},"delta":{"role":"assistant","content":"**（","name":"","refusal":false,"function_call":"","reasoning_content":"null"},"finish_reason":"null"}],"usage":{"promptTokens":57,"completionTokens":29,"totalTokens":86},"result":{"done":true,"error":""},"extra":{}}
