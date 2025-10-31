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
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template #packageCostId="scope">
          {{
            scope.row.$packageCostId == "1"
              ? $t("upms.tenantpackagerecharge.daily")
              : scope.row.$packageCostId == "2"
                ? $t("upms.tenantpackagerecharge.monthly")
                : scope.row.$packageCostId == "3"
                  ? $t("upms.tenantpackagerecharge.yearly")
                  : ""
          }}
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, getCurrentInstance, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  addObj,
  putObj,
  delObj
} from "@/api/upms/tenantpackagerecharge";
import { tableOption } from "@/const/crud/upms/tenantpackagerecharge";

export default {
  name: "systenantpackagerecharge",
  props: {
    tenantId: {
      type: String,
      default: ""
    },
    isPay: {
      type: String,
      default: ""
    }
  },
  setup(props) {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {},
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "create_time"
      },
      paramsSearch: {},
      tableLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["upms:tenantpackagerecharge:add"] ? true : false,
        delBtn: permissions["upms:tenantpackagerecharge:del"] ? true : false,
        editBtn: permissions["upms:tenantpackagerecharge:edit"] ? true : false,
        viewBtn: permissions["upms:tenantpackagerecharge:get"] ? true : false
      };
    });
    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        filterForm(
          Object.assign(
            {
              current: page.currentPage,
              size: page.pageSize,
              descs: data.page.descs,
              ascs: data.page.ascs,
              tenantId: props.tenantId || "",
              isPay: props.isPay || ""
            },
            params,
            data.paramsSearch
          )
        )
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

    function handleDel(row) {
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

    function handleUpdate(row, index, done, loading) {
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

    function handleSave(row, done, loading) {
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

    function searchChange(params, done) {
      params = filterForm(params);
      data.paramsSearch = params;
      data.page.currentPage = 1;
      getPageF(data.page, params);
      done();
    }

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

    function refreshChange() {
      getPageF(data.page);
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
      refreshChange
    };
  }
};
</script>
