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
    <avue-crud
      ref="crudCostRef"
      v-model:defaults="defaults"
      v-model="form"
      v-model:page="page"
      :data="tableData"
      :permission="permissionList"
      :table-loading="tableLoading"
      :option="tableOption"
      :before-open="beforeOpen"
      @on-load="getPageF"
      @refresh-change="refreshChange"
      @row-update="handleUpdate"
      @row-save="handleSave"
      @row-del="handleDel"
      @sort-change="sortChange"
      @search-change="searchChange"
    >
      <template #amount="scope">
        <div class="jl-amount-sm jl-text-price">
          {{
            priceToThousands(scope.row.amount, {
              digit: 2
            })
          }}
        </div>
      </template>
    </avue-crud>
  </div>
</template>
<script lang="ts">
import {
  computed,
  getCurrentInstance,
  reactive,
  ref,
  toRefs,
  watch
} from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { getPage, addObj, putObj, delObj } from "@/api/upms/tenantpackagecost";
import { tableOption } from "@/const/crud/upms/tenantpackagecost";
// noinspection TypeScriptCheckImport
import { priceToThousands } from "@pureadmin/utils";

export default {
  props: {
    packageId: {
      type: String
    }
  },
  setup(props) {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {
        img: undefined
      },
      tableData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: "", //升序字段
        descs: "" //降序字段
      },
      paramsSearch: {},
      tableLoading: false,
      defaults: {},
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["upms:tenantpackagecost:add"] ? true : false,
        delBtn: permissions["upms:tenantpackagecost:del"] ? true : false,
        editBtn: permissions["upms:tenantpackagecost:edit"] ? true : false,
        viewBtn: permissions["upms:tenantpackagecost:get"] ? true : false
      };
    });
    // watch packageId
    watch(
      () => props.packageId,
      () => {
        data.paramsSearch = {
          packageId: props.packageId
        };
        getPageF(data.page, data.paramsSearch);
      }
    );
    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs,
            packageId: props.packageId
          },
          params,
          data.paramsSearch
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
      row.img = row.img.length > 0 ? row.img[0] : "";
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
      row.img = row.img.length > 0 ? row.img[0] : "";
      row.packageId = props.packageId;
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
    const crudCostRef = ref();
    function beforeOpen(done, type) {
      window.openType = type;
      if (type == "add") {
        data.form.img = [];
      } else {
        data.form.img = [data.form.img];
      }

      // 如果计费类型新增过就不能再选择了
      const hasTypes = data.tableData.map(item => item.type);
      crudCostRef.value.defaults.type.dicData.map(item => {
        if (hasTypes.includes(item.value)) {
          item.disabled = true;
        } else {
          item.disabled = false;
        }
      });
      done();
    }
    return {
      ...toRefs(data),
      crudCostRef,
      permissions,
      permissionList,
      priceToThousands,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      refreshChange,
      beforeOpen
    };
  }
};
</script>
