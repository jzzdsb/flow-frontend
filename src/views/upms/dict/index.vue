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
      <el-row :gutter="10">
        <el-col :span="clickObj ? 12 : 24">
          <div class="jl-border">
            <avue-crud
              ref="crud"
              v-model:page="page"
              :data="tableData"
              :permission="permissionList"
              :table-loading="tableLoading"
              :option="tableOption"
              v-model="form"
              @on-load="getPageF"
              @row-update="handleUpdate"
              @row-save="handleSave"
              @search-change="searchChange"
              @sort-change="sortChange"
              @refresh-change="refreshChange"
              @row-del="handleDel"
            >
              <template v-slot:menu="scope">
                <el-button
                  link
                  type="primary"
                  icon="position"
                  size="small"
                  @click="handleItem(scope.row)"
                  >{{ $t("upms.dict.keyValueList") }}</el-button
                >
              </template>
            </avue-crud>
          </div>
        </el-col>
        <el-col :span="12" v-if="clickObj">
          <el-card class="box-card" shadow="never">
            <template v-slot:header>
              <el-row justify="space-between" align="middle">
                <el-col :span="20">
                  <el-icon><DocumentCopy /></el-icon
                  >{{ $t("upms.dict.typeKeyValueList") }}{{ clickObj.type }}
                </el-col>
                <el-col :span="4">
                  <el-button link type="danger" @click="handleItem()">{{
                    $t("commons.close")
                  }}</el-button>
                </el-col>
              </el-row>
            </template>
            <avue-crud
              ref="crud2"
              v-model="form2"
              v-model:page="page2"
              :data="tableData2"
              :permission="permissionList"
              :before-open="beforeOpen2"
              :option="tableOption2"
              :table-loading="tableLoading2"
              @on-load="getPage2F"
              @row-update="handleUpdate2"
              @row-save="handleSave2"
              @row-del="handleDel2"
              @refresh-change="refreshChange2"
              @sort-change="sortChange2"
            />
          </el-card>
        </el-col>
      </el-row>
    </basic-container>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, computed, reactive, toRefs } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import {
  getPage,
  addObj,
  putObj,
  delObj,
  getPage2,
  addObj2,
  putObj2,
  delObj2,
  type ObjVO
} from "@/api/upms/dict";
import { tableOption2, tableOption } from "@/const/crud/upms/dict";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      clickObj: null,
      form: {} as ObjVO,
      dialogFormVisible: false,
      tableData: [],
      tableOption: tableOption,
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      tableLoading: false,
      form2: {
        dictId: "",
        type: ""
      },
      tableData2: [],
      page2: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      paramsSearch2: {},
      tableLoading2: false,
      tableOption2: tableOption2
    });
    // 表格按钮权限
    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: !!permissions["sys:dict:add"],
        delBtn: !!permissions["sys:dict:del"],
        editBtn: !!permissions["sys:dict:edit"]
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

    function getPageF(page, params?: PageVO) {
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
        data.tableData = response.data.records;
        data.page.total = response.data.total;
        data.page.currentPage = page.currentPage;
        data.page.pageSize = page.pageSize;
        data.tableLoading = false;
      });
    }

    function handleUpdate(row: ObjVO, index, done, loading) {
      putObj(filterForm(row))
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          getPageF(data.page);
          done();
        })
        .catch(err => {
          proxy.$message({
            showClose: true,
            message: err.message,
            type: "error"
          });
          loading();
        });
    }
    /**
     * @title 数据添加
     * @param row 为当前的数据
     * @param done 为表单关闭函数
     *
     **/
    function handleSave(row: ObjVO, done, loading) {
      addObj(filterForm(row))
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
    function searchChange(form: ObjVO, done) {
      getPageF(data.page, filterForm(form));
      done();
    }
    function handleDel(row: ObjVO) {
      proxy
        .$confirm(
          proxy.$t("upms.dict.confirmDeletion"),
          proxy.$t("upms.dict.warning"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(function () {
          return delObj(row);
        })
        .then(() => {
          data.tableData = [];
          getPageF(data.page);
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
          handleItem();
        })
        .catch(function () {});
    }
    function refreshChange() {
      getPageF(data.page);
    }
    function handleItem(row?: ObjVO) {
      if (row) {
        data.clickObj = row;
        data.page2.currentPage = 1;
        getPage2F(data.page2);
      } else {
        data.clickObj = null;
      }
    }
    function beforeOpen2(done) {
      data.form2.dictId = data.clickObj.id;
      data.form2.type = data.clickObj.type;
      done();
    }
    function sortChange2(val) {
      const prop = val.prop
        ? val.prop.replace(/([A-Z])/g, "_$1").toLowerCase()
        : "";
      if (val.order == "ascending") {
        data.page2.descs = "";
        data.page2.ascs = prop;
      } else if (val.order == "descending") {
        data.page2.ascs = "";
        data.page2.descs = prop;
      } else {
        data.page2.ascs = "";
        data.page2.descs = "";
      }
      getPage2F(data.page2);
    }
    function getPage2F(page, params?: any) {
      data.tableLoading2 = true;
      getPage2(
        Object.assign(
          {
            current: data.page2.currentPage,
            size: data.page2.pageSize,
            descs: data.page2.descs,
            ascs: data.page2.ascs
          },
          params,
          data.paramsSearch2,
          {
            dictId: data.clickObj.id
          }
        )
      )
        .then(response => {
          data.tableData2 = response.data.records;
          data.page2.total = response.data.total;
          data.page2.currentPage = page.currentPage;
          data.page2.pageSize = page.pageSize;
          data.tableLoading2 = false;
        })
        .catch(() => {
          data.tableLoading2 = false;
        });
    }
    /**
     * @title 数据删除
     * @param row 为当前的数据
     * @param index 为当前删除数据的行数
     *
     **/
    function handleDel2(row: ObjVO) {
      proxy
        .$confirm(proxy.$t("commons.confirmDelete"), proxy.$t("commons.tip"), {
          confirmButtonText: proxy.$t("commons.confirm"),
          cancelButtonText: proxy.$t("commons.cancel"),
          type: "warning"
        })
        .then(function () {
          return delObj2(row.id);
        })
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
          getPage2F(data.page2);
        });
    }
    /**
     * @title 数据更新
     * @param row 为当前的数据
     * @param index 为当前更新数据的行数
     * @param done 为表单关闭函数
     *
     **/
    function handleUpdate2(row: ObjVO, index, done, loading) {
      putObj2(row)
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.updateSuccess"),
            type: "success"
          });
          done();
          getPage2F(data.page2);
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
    function handleSave2(row: ObjVO, done, loading) {
      addObj2(
        Object.assign(
          {
            dictId: data.clickObj.id,
            type: data.clickObj.type
          },
          row
        )
      )
        .then(() => {
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.addSuccess"),
            type: "success"
          });
          done();
          getPage2F(data.page2);
        })
        .catch(() => {
          loading();
        });
    }
    function refreshChange2() {
      getPage2(data.page2);
    }

    return {
      ...toRefs(data),
      permissionList,
      handleItem,
      sortChange,
      getPageF,
      handleUpdate,
      handleSave,
      searchChange,
      handleDel,
      refreshChange,
      beforeOpen2,
      getPage2F,
      handleUpdate2,
      handleSave2,
      handleDel2,
      sortChange2,
      refreshChange2
    };
  }
};
</script>
