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
      <el-row style="padding: 20px" :gutter="18">
        <el-col :span="4">
          <div class="grid-content" style="margin-bottom: 10px">
            <el-select
              v-model="q.sysDatasourceId"
              :placeholder="$t('gen.gen.selectDatasourceId')"
              @change="searchChange"
            >
              <el-option
                v-for="item in dataSourceList"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </div>
        </el-col>
        <el-col :span="3">
          <div class="grid-content">
            <el-button type="primary" @click="setting" @close="dsBox = false"
              >{{ $t("gen.gen.datasourceConfig") }}
            </el-button>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="grid-content">
            <el-input
              v-model="q.tableName"
              :placeholder="$t('gen.gen.tableName')"
            />
          </div>
        </el-col>
        <el-col :span="3">
          <div class="grid-content">
            <el-button type="primary" @click="searchChange"
              >{{ $t("commons.search") }}
            </el-button>
          </div>
        </el-col>
      </el-row>
      <avue-crud
        ref="crud"
        v-model:page="page"
        :data="tableData"
        :table-loading="tableLoading"
        :option="tableOption"
        @on-load="getPageF"
        @sort-change="sortChange"
        @refresh-change="refreshChange"
      >
        <!-- <template #menu-left="{}">
          <el-button type="primary" @click="batchDownload()"
            >{{ $t("gen.gen.batchDownload") }}
          </el-button>
        </template> -->

        <template v-slot:menu="scope">
          <el-button type="primary" link @click="handleCodeView(scope.row)"
            >{{ $t("gen.gen.preview") }}
          </el-button>
          <el-button type="primary" link @click="handleConfig(scope.row)"
            >{{ $t("gen.gen.config") }}
          </el-button>
          <el-button type="primary" link @click="generatorCodeF(scope.row)"
            >{{ $t("gen.gen.generatorCode") }}
          </el-button>
          <el-button type="primary" link @click="handleClear(scope.row)"
            >{{ $t("gen.gen.clearConfig") }}
          </el-button>
        </template>
      </avue-crud>

      <el-drawer
        v-model="box"
        draggable
        :title="$t('gen.gen.config')"
        size="80%"
        lock-scroll
      >
        <avue-tabs :option="genConfig.option" @change="handleTabChange" />
        <div v-if="genConfig.tabsActive.prop === 'table'" class="pull-auto">
          <avue-form
            ref="formRef"
            v-model="formData"
            :option="formOption"
            @submit="putGenTableF"
          />
        </div>
        <div v-else class="pull-auto">
          <avue-crud
            ref="crudRef"
            :option="tableColumnOption"
            :data="formData.genTableColumns"
          />
        </div>
      </el-drawer>

      <el-dialog
        v-model="dsBox"
        draggable
        :title="$t('gen.gen.datasourceConfig')"
        width="90%"
        :table-loading="tableLoading"
        @close="dsBox = false"
      >
        <avue-crud
          ref="data-source-settings-crud"
          v-model:value="dsForm"
          v-model:page="dsPage"
          :data="tableDsData"
          :option="tableDsOption"
          :before-open="handleOpenBefore"
          @row-update="handleUpdate"
          @row-save="handleSave"
          @row-del="handleDel"
          @refresh-change="refreshDsChange"
          @on-load="getDsList"
        />
      </el-dialog>

      <!-- 预览界面 -->
      <el-dialog
        v-model="preview.open"
        :title="preview.title"
        draggable
        width="80%"
        top="5vh"
      >
        <el-tabs v-model="preview.activeName">
          <el-tab-pane
            v-for="(value, key) in preview.data"
            :key="key"
            :label="extractLabel(key)"
            :name="extractLabel(key)"
          >
            <div style="position: absolute; top: 5px; right: 5px">
              <button
                style="
                  background: #4caf50;
                  color: white;
                  border: none;
                  padding: 5px 10px;
                  margin-left: 5px;
                  border-radius: 3px;
                  cursor: pointer;
                  font-size: 12px;
                "
                @click="selectAllCode()"
              >
                全选
              </button>
              <button
                style="
                  background: #4caf50;
                  color: white;
                  border: none;
                  padding: 5px 10px;
                  margin-left: 5px;
                  border-radius: 3px;
                  cursor: pointer;
                  font-size: 12px;
                "
                @click="copyToClipboard()"
              >
                复制
              </button>
            </div>
            <pre
              ref="preRefs"
              style="height: 600px; overflow-y: scroll; border: 1px solid #ccc"
              >{{ value }}</pre
            >
          </el-tab-pane>
        </el-tabs>
      </el-dialog>
    </basic-container>
  </div>
</template>

<script lang="ts">
import { getCurrentInstance, onMounted, reactive, ref, toRefs } from "vue";
import {
  addObj,
  delObj,
  fetchDsList,
  fetchSelectDsList,
  generatorCode,
  generatorView,
  getPage,
  putObj,
  reset
} from "@/api/gen/gen";
import {
  getObj as getGenTable,
  putObj as putGenTable
} from "@/api/gen/gentable";
import {
  formOption,
  tableDsOption,
  tableOption,
  tableColumnOption
} from "@/const/crud/gen/gen";
import { filterForm } from "@/utils/gcbd-util";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      dsBox: false,
      q: {
        tableName: "",
        sysDatasourceId: ""
      },
      dataSourceList: [],
      tableData: [],
      tableDsData: [],
      formData: {},
      box: false,
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: ""
      },
      dsPage: {
        total: 0,
        currentPage: 1,
        pageSize: 20
      },
      dsForm: {
        password: ""
      },
      tableLoading: false,
      tableOption: tableOption,
      tableColumnOption: tableColumnOption,
      tableDsOption: tableDsOption,
      formOption: formOption,
      previewData: [],
      preview: {
        open: false,
        title: proxy.$t("gen.gen.preview"),
        data: {} as any,
        activeName: "Entity.java"
      },
      genConfig: {
        option: {
          column: [
            { icon: "el-icon-info", label: "表信息", prop: "table" },
            { icon: "el-icon-info", label: "字段配置", prop: "column" }
          ]
        },
        tabsActive: { icon: "el-icon-info", label: "表信息", prop: "table" }
      }
    });

    onMounted(() => {
      getdataSourceList();
    });

    const handleTabChange = column => {
      // if (column.prop == "column") {
      //   for (let i = 0; i < data.formData.genTableColumns.length; i++) {
      //     data.formData.genTableColumns[i].$cellEdit = true;
      //   }
      // }
      data.genConfig.tabsActive = column;
    };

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
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs
          },
          params,
          filterForm(data.q)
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

    //  批量下载代码
    function batchDownload() {
      if (data.tableData) {
        data.tableData.forEach(element => {
          generatorCodeF(element);
        });
      }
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
          proxy.$message.success(proxy.$t("commons.delSuccess"));
          getDsList(data.page);
          getdataSourceList();
        });
    }

    function handleOpenBefore(show) {
      data.dsForm.password = undefined;
      show();
    }

    function handleUpdate(row, index, done, loading) {
      putObj(row)
        .then(() => {
          proxy.$message.success(proxy.$t("commons.updateSuccess"));
          done();
          getDsList(data.page);
          getdataSourceList();
        })
        .catch(() => {
          loading();
        });
    }

    function handleSave(row, done, loading) {
      addObj(row)
        .then(() => {
          proxy.$message.success(proxy.$t("commons.addSuccess"));
          done();
          getDsList(data.page);
          getdataSourceList();
        })
        .catch(() => {
          loading();
        });
    }

    function getDsList(page, params?: any) {
      fetchDsList(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize
          },
          params
        )
      ).then(response => {
        data.tableDsData = response.data.records;
        data.dsPage.total = response.data.total;
      });
    }

    function handleCodeView(row) {
      getGenTable(row.tableName, data.q.sysDatasourceId).then(response => {
        if (response.data) {
          response.data.sysDatasourceId = data.q.sysDatasourceId;
          generatorView(response.data).then(response => {
            data.preview.data = response.data;
            data.preview.open = true;
          });
        } else {
          proxy
            .$confirm(proxy.$t("gen.gen.configTip"), proxy.$t("commons.tip"), {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            })
            .then(function () {
              handleConfig(row);
            });
        }
      });
    }

    function generatorCodeF(row) {
      getGenTable(row.tableName, data.q.sysDatasourceId).then(response => {
        if (response.data) {
          response.data.sysDatasourceId = data.q.sysDatasourceId;
          generatorCode(response.data).then(() => {});
        } else {
          proxy
            .$confirm(proxy.$t("gen.gen.configTip"), proxy.$t("commons.tip"), {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            })
            .then(function () {
              handleConfig(row);
            });
        }
      });
    }

    function handleClear(row) {
      if (!row.id) {
        proxy.$message.error(proxy.$t("gen.gen.configTip"));
        return;
      }
      reset(row.id).then(response => {
        if (response.data) {
          proxy.$message.success(proxy.$t("gen.gen.resetSuccess"));
        } else {
          proxy.$message.error(proxy.$t("gen.gen.resetFail"));
        }
      });
    }

    function handleConfig(row) {
      getGenTable(row.tableName, data.q.sysDatasourceId).then(response => {
        let formData = response.data;
        if (formData == null) {
          formData = {
            id: "",
            genKey: "",
            tableName: row.tableName,
            tableComment: "",
            packageName: "",
            moduleName: "",
            author: "",
            tablePrefix: "",
            parentMenuId: "",
            genTableColumns: []
          };
        }
        formData.genTableColumns = formData.genTableColumns || [];
        for (let i = 0; i < formData.genTableColumns.length; i++) {
          const column = formData.genTableColumns[i];
          column.$cellEdit = true;
          column.htmlType = "input";
          column.queryType = "EQ";
          // 根据字段名和注释自动设置查询方式
          const name = column.columnName.toLowerCase();
          const comment = column.columnComment
            ? column.columnComment.toLowerCase()
            : "";
          if (
            name.includes("create_id") ||
            name.includes("update_id") ||
            name.includes("tenant_id") ||
            name.includes("del_flag") ||
            name.includes("is_delete") ||
            comment.includes("租户") ||
            comment.includes("创建人")
          ) {
            if (!column.isList) column.isList = "0";
            if (!column.isView) column.isView = "0";
            if (!column.isQuery) column.isQuery = "0";
            if (!column.isEdit) column.isEdit = "0";
            if (!column.isInsert) column.isInsert = "0";
          }
          if (
            name.includes("name") ||
            name.includes("title") ||
            name.includes("remark") ||
            name.includes("desc") ||
            name.includes("code") ||
            name.includes("key") ||
            comment.includes("名称") ||
            comment.includes("描述") ||
            comment.includes("备注")
          ) {
            column.queryType = "LIKE";
            if (!column.isList) column.isList = "1";
            if (!column.isView) column.isView = "1";
            if (!column.isQuery) column.isQuery = "1";
            if (!column.isEdit) column.isEdit = "1";
            if (!column.isInsert) column.isInsert = "1";
          } else if (
            name.includes("time") ||
            name.includes("date") ||
            comment.includes("时间") ||
            comment.includes("日期")
          ) {
            column.queryType = "BETWEEN";
          } else if (
            name.includes("type") ||
            name.includes("status") ||
            comment.includes("类型") ||
            comment.includes("状态")
          ) {
            column.queryType = "EQ";
            column.isQuery = "1";
          } else {
            column.queryType = "EQ";
          }
          // 根据字段类型自动设置显示类型
          if (!column.htmlType) {
            const type = column.columnType
              ? column.columnType.toLowerCase()
              : "";
            if (
              type.includes("int") ||
              type.includes("number") ||
              type.includes("decimal")
            ) {
              column.htmlType = "number";
            } else if (
              type.includes("text") ||
              type.includes("longtext") ||
              type.includes("mediumtext") ||
              type.includes("clob")
            ) {
              column.htmlType = "textarea";
            } else if (
              type.includes("date") ||
              type.includes("time") ||
              type.includes("year")
            ) {
              if (type.includes("datetime") || type.includes("timestamp")) {
                column.htmlType = "datetime";
              } else if (type.includes("date")) {
                column.htmlType = "date";
              } else {
                column.htmlType = "time";
              }
            } else if (type.includes("char") || type.includes("varchar")) {
              if (column.maxLength > 200) {
                column.htmlType = "textarea";
              } else {
                column.htmlType = "input";
              }
            } else if (type.includes("tinyint(1)") || type.includes("bit(1)")) {
              column.htmlType = "switch";
            } else {
              column.htmlType = "input";
            }
          }
          // 根据字段名设置是否必填
          if (
            name.includes("id") ||
            name.includes("name") ||
            name.includes("title") ||
            name.includes("code") ||
            name.includes("key")
          ) {
            if (!column.isRequired) column.isRequired = "1";
          } else {
            if (!column.isRequired) column.isRequired = "0";
          }
          // 主键字段特殊处理
          if (column.isPk === "1") {
            column.isInsert = "0";
            column.isEdit = "0";
            column.isView = "0";
            column.isList = "0";
          }
          // 时间字段特殊处理
          if (
            column.columnName.includes("time") ||
            column.columnName.includes("date")
          ) {
            column.isInsert = "0";
            column.isEdit = "0";
            column.isQuery = "0";
          }
          // 密码字段特殊处理
          if (column.columnName.toLowerCase().includes("password")) {
            column.isList = "0";
            column.isView = "0";
            column.htmlType = "password";
          }
          // 设置默认排序
          if (!column.sort) {
            column.sort = i;
          }
          // 设置默认显示配置
          if (!column.isList) column.isList = "1";
          if (!column.isView) column.isView = "1";
          if (!column.isQuery) column.isQuery = "0";
          if (!column.isEdit) column.isEdit = "1";
          if (!column.isInsert) column.isInsert = "1";
        }
        data.formData = formData;
        data.box = true;
      });
    }

    function putGenTableF(form, done) {
      data.formData.sysDatasourceId =
        data.formData.sysDatasourceId || data.q.sysDatasourceId;
      putGenTable(data.formData)
        .then(() => {
          data.box = false;
          done();
        })
        .catch(() => {
          done();
        });
    }

    function refreshChange() {
      getPageF(data.page);
    }

    function refreshDsChange() {
      getDsList(data.page);
    }

    function setting() {
      data.dsBox = true;
    }

    function searchChange() {
      getPageF(data.page);
    }

    function getdataSourceList() {
      fetchSelectDsList().then(response => {
        data.dataSourceList = response.data;
      });
    }

    // 优化类型声明错误
    function extractLabel(key: any): string {
      return key.substring(key.lastIndexOf("/") + 1, key.indexOf(".vm"));
    }

    // 全选代码
    function selectAllCode() {
      const preElement = Array.from(document.querySelectorAll("pre")).filter(
        pre => {
          // 检查元素是否可见
          return (
            pre.offsetWidth > 0 && // 宽度 > 0（非隐藏）
            pre.offsetHeight > 0 && // 高度 > 0（非隐藏）
            getComputedStyle(pre).display !== "none" && // 不是 display: none
            getComputedStyle(pre).visibility !== "hidden" && // 不是 visibility: hidden
            getComputedStyle(pre).opacity !== "0" // 不是 opacity: 0
          );
        }
      )[0];
      const range = document.createRange();
      range.selectNode(preElement);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
    }

    // 复制到剪贴板
    function copyToClipboard() {
      try {
        const preElement = Array.from(document.querySelectorAll("pre")).filter(
          pre => {
            // 检查元素是否可见
            return (
              pre.offsetWidth > 0 && // 宽度 > 0（非隐藏）
              pre.offsetHeight > 0 && // 高度 > 0（非隐藏）
              getComputedStyle(pre).display !== "none" && // 不是 display: none
              getComputedStyle(pre).visibility !== "hidden" && // 不是 visibility: hidden
              getComputedStyle(pre).opacity !== "0" // 不是 opacity: 0
            );
          }
        )[0];
        const range = document.createRange();
        range.selectNode(preElement);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        const successful = document.execCommand("copy");
        if (successful) {
          proxy.$message.success(proxy.$t("gen.gen.copySuccess"));
        } else {
          proxy.$message.error(proxy.$t("gen.gen.copyFail"));
        }
      } catch (err) {
        proxy.$message.error(proxy.$t("gen.gen.copyFail"));
      }
      window.getSelection().removeAllRanges();
    }

    return {
      ...toRefs(data),
      extractLabel,
      sortChange,
      getPageF,
      handleDel,
      handleOpenBefore,
      handleUpdate,
      handleSave,
      getDsList,
      handleCodeView,
      batchDownload,
      generatorCodeF,
      handleConfig,
      putGenTableF,
      refreshChange,
      refreshDsChange,
      setting,
      searchChange,
      getdataSourceList,
      handleTabChange,
      selectAllCode,
      copyToClipboard,
      handleClear
    };
  }
};
</script>

<style lang="css">
.pull-auto {
  margin-top: 20px;
}
</style>
