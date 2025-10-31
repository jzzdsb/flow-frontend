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
    <!-- 系统页面 -->
    <basic-container>
      <avue-crud
        ref="crud"
        v-model="form"
        v-model:page="page"
        v-model:defaults="defaults"
        :data="tableData"
        :before-open="beforeOpen"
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
        <template v-slot:agreementType="scope">
          <div>
            {{ scope.row.$agreementType }}
            [{{ agreementTypeNote(scope.row.agreementType) }}]
          </div>
        </template>
        <template v-slot:agreementContent-form="scope">
          <div>
            <BaseEditor
              v-model:value="form.agreementContent"
              :disabled="scope.disabled"
            />
          </div>
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { computed, getCurrentInstance, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import { getPage, addObj, putObj, delObj } from "@/api/upms/agreementconfig";
import { remote } from "@/api/upms/dict";
import { tableOption } from "@/const/crud/upms/agreementconfig";
import BaseEditor from "@/components/editor/BaseEditor.vue";

export default {
  name: "agreementconfig",
  components: { BaseEditor },
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      form: {
        agreementContent: ""
      },
      tableData: [],
      dicData: [],
      page: {
        total: 0, // 总页数
        currentPage: 1, // 当前页数
        pageSize: 20, // 每页显示多少条
        ascs: [], //升序字段
        descs: [] //降序字段
      },
      defaults: {
        agreementType: { dicData: [] }
      },
      paramsSearch: {},
      tableLoading: false,
      tableOption: tableOption
    });
    // 获取权限
    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        addBtn: permissions["upms:agreementconfig:add"] ? true : false,
        delBtn: permissions["upms:agreementconfig:del"] ? true : false,
        editBtn: permissions["upms:agreementconfig:edit"] ? true : false,
        viewBtn: permissions["upms:agreementconfig:get"] ? true : false
      };
    });
    function getPageF(page, params?) {
      data.tableLoading = true;
      getPage(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs
          },
          params,
          data.paramsSearch
        )
      )
        .then(async response => {
          data.tableData = response.data.records;
          data.page.total = response.data.total;
          data.page.currentPage = page.currentPage;
          data.page.pageSize = page.pageSize;
          data.tableLoading = false;
          // 加载协议类型
          getDicData();
        })
        .catch(() => {
          data.tableLoading = false;
        });
    }

    function handleDel(row) {
      proxy
        .$confirm(proxy.$t("commons.delConfirm"), proxy.$t("commons.tip"), {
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
        data.page.descs = [];
        data.page.ascs = prop;
      } else if (val.order == "descending") {
        data.page.ascs = [];
        data.page.descs = prop;
      } else {
        data.page.ascs = [];
        data.page.descs = [];
      }
      getPageF(data.page);
    }

    function refreshChange() {
      getPageF(data.page);
    }

    function getDicData() {
      remote("agreement_type").then(res => {
        data.dicData = res.data || [];
      });
    }
    function setDicData() {
      // 将已有类型变为不可选择
      proxy.$nextTick(() => {
        const dicDataTemp = [];
        data.dicData.forEach(item1 => {
          // 如果data.dicData不存在就push
          if (
            data.tableData.findIndex(
              item => item1.value == item.agreementType
            ) == -1
          ) {
            dicDataTemp.push({
              label: item1.label,
              value: item1.value,
              desc: item1.description
            });
          }
        });
        data.defaults.agreementType.dicData = dicDataTemp;
      });
    }
    function beforeOpen(done, type) {
      if (type == "add") {
        // 将已有类型变为不可选择
        setDicData();
      } else {
        proxy.$nextTick(() => {
          data.defaults.agreementType.dicData = data.dicData;
        });
      }
      done();
    }
    // 协议说明
    function agreementTypeNote(type) {
      return data.dicData.find(item => item.value == type)?.description;
    }

    return {
      ...toRefs(data),
      beforeOpen,
      permissions,
      permissionList,
      getPageF,
      handleDel,
      handleUpdate,
      handleSave,
      searchChange,
      sortChange,
      agreementTypeNote,
      refreshChange
    };
  }
};
</script>
