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
    <div class="jl-text-tips ml-5">
      {{ $t("upms.client.tips")
      }}<el-link
        class="ml-[20px]"
        href="https://www.ruanyifeng.com/blog/2014/05/oauth_2_0.html"
        target="_blank"
        type="primary"
        >{{ $t("upms.client.document") }}<el-icon><TopRight /></el-icon
      ></el-link>
    </div>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :table-loading="tableLoading"
        :option="tableOption"
        :permission="permissionList"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
      />
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { addObj, delObj, getPage, putObj } from "@/api/upms/client";
import { tableOption } from "@/const/crud/upms/client";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      tableData: [],
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      tableLoading: false,
      tableOption: tableOption
    });

    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: permissions["sys:client:add"] ? true : false,
        delBtn: permissions["sys:client:del"] ? true : false,
        editBtn: permissions["sys:client:edit"] ? true : false,
        viewBtn: permissions["sys:client:get"] ? true : false
      };
    });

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

    function getPageF(page, params?: any) {
      data.tableLoading = true;
      getPage(
        Object.assign(
          {
            current: data.page.currentPage,
            size: data.page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs
          },
          params
        )
      ).then(response => {
        const tableData = response.data.records;
        tableData.forEach(function (item) {
          item.authorizedGrantTypes = item.authorizedGrantTypes.split(",");
        });
        data.tableData = tableData;
        data.page.total = response.data.total;
        data.page.currentPage = page.currentPage;
        data.page.pageSize = page.pageSize;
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
      row.authorizedGrantTypes = row.authorizedGrantTypes.join(",");
      putObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          getPageF(data.page);
          done();
        })
        .catch(() => {
          loading();
        });
    }
    /**
     * @title 数据添加
     * @param row 为当前的数据
     * @param done 为表单关闭函数
     *
     **/
    function handleSave(row, done, loading) {
      row.authorizedGrantTypes = row.authorizedGrantTypes.join(",");
      addObj(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          getPageF(data.page);
          done();
        })
        .catch(() => {
          loading();
        });
    }
    function refreshChange() {
      getPageF(data.page);
    }

    return {
      ...toRefs(data),
      permissionList,
      sortChange,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      refreshChange
    };
  }
};
</script>
