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
    <el-tabs v-model="type" type="border-card" @tab-click="handleClickTab">
      <el-tab-pane name="1">
        <template v-slot:label>
          <span>{{ $t("upms.h5portaldomain.mallPC") }}</span>
        </template>
      </el-tab-pane>
      <el-tab-pane name="2">
        <template v-slot:label>
          <span>{{ $t("upms.h5portaldomain.mallH5Mobile") }}</span>
        </template>
      </el-tab-pane>
    </el-tabs>
    <basic-container class="mt-[-15px]">
      <avue-crud
        ref="crud"
        :data="tableData"
        :permission="permissionList"
        :table-loading="tableLoading"
        v-model="form"
        :before-open="beforeOpen"
        :option="tableOption"
        @on-load="getPageF"
        @refresh-change="refreshChange"
        @row-update="handleUpdate"
        @row-save="handleSave"
        @row-del="handleDel"
        @sort-change="sortChange"
        @search-change="searchChange"
      >
        <template v-slot:menu-left>
          <div class="flex items-center">
            <el-button
              class="mr-[10px]"
              v-if="showAdd"
              type="primary"
              icon="el-icon-plus"
              size="small"
              @click="$refs.crud.rowAdd()"
              >{{ $t("commons.addNew") }}</el-button
            >
            <el-popover :title="$t('commons.tip')" :width="450" trigger="hover">
              <template #reference>
                <el-icon class="ml-1"><Warning /></el-icon>
              </template>
              <div>{{ $t("upms.h5portaldomain.maxDomainCount") }}</div>
              <div class="flex items-center">
                {{ $t("upms.h5portaldomain.maxDomainCount2") }}
              </div>
            </el-popover>
            <el-button
              v-if="showResetDomain"
              type="primary"
              icon="el-icon-refresh-right"
              size="small"
              @click="setDefaultDomain()"
              >{{ $t("upms.h5portaldomain.setDefaultDomain") }}</el-button
            >
            <span style="font-size: 14px"
              >{{ $t("upms.h5portaldomain.existingDomainCount")
              }}{{ domainTotal
              }}{{ $t("upms.h5portaldomain.domainCount") }}</span
            >
          </div>
        </template>

        <template v-slot:menu="{ row, index }">
          <el-button
            v-if="row.isDefault == '0'"
            link
            type="primary"
            icon="el-icon-delete"
            size="small"
            @click="$refs.crud.rowDel(row, index)"
            >{{ $t("upms.h5portaldomain.delete") }}</el-button
          >
          <el-button
            v-if="row.isDefault == '1'"
            link
            type="primary"
            size="small"
            @click="setDefaultDomain()"
            >{{ $t("upms.h5portaldomain.resetDefaultDomain") }}</el-button
          >
        </template>
        <template #id="{ row }">
          <el-link type="primary" :href="'http://' + row.id" target="_blank">{{
            row.id
          }}</el-link>
        </template>
        <template #isAccessHttp="{ row }">
          <div v-if="!tableLoading" class="flex justify-center items-center">
            <el-switch
              v-model="row.isAccessHttp"
              style="
                --el-switch-on-color: #13ce66;
                --el-switch-off-color: #ff4949;
              "
              inline-prompt
              active-icon="Check"
              inactive-icon="Close"
              @change="changeAccessHttp(row)"
            />
            <el-popover
              :title="$t('upms.h5portaldomain.enableHttpLinkAccess')"
              :width="550"
              trigger="hover"
              placement="top"
            >
              <template #reference>
                <el-icon class="ml-2">
                  <Warning />
                </el-icon>
              </template>
              <div>
                <div>
                  <el-link
                    type="primary"
                    :href="'http://' + row.id"
                    target="_blank"
                    >http://{{ row.id }}</el-link
                  >
                </div>
                <div>
                  <el-link
                    type="primary"
                    :href="'http://www.' + row.id"
                    target="_blank"
                    >http://www.{{ row.id }}</el-link
                  >
                </div>
                <div v-if="row.isDefault != `1`">
                  <div>
                    {{ $t("upms.h5portaldomain.mustResolveDomain") }}{{ row.id
                    }}{{
                      $t("upms.h5portaldomain.parseDefaultDomain", {
                        value: row.id
                      })
                    }}{{ defaultPcDomain
                    }}{{ $t("upms.h5portaldomain.otherwiseCannotAccess") }}
                  </div>
                  <div>
                    {{ $t("upms.h5portaldomain.domainResolutionGuide") }}
                  </div>
                  <el-image
                    src="/img/h5portaldomain/domain-tip.png"
                    style="width: 530px; height: 300px"
                    :preview-src-list="['/img/h5portaldomain/domain-tip.png']"
                    :preview-teleported="true"
                    fit="cover"
                  />
                </div>
              </div>
            </el-popover>
          </div>
        </template>
        <template #isAccessHttps="{ row }">
          <div v-if="!tableLoading">
            <div class="flex justify-center items-center">
              <el-switch
                v-model="row.isAccessHttps"
                style="
                  --el-switch-on-color: #13ce66;
                  --el-switch-off-color: #ff4949;
                "
                inline-prompt
                active-icon="Check"
                inactive-icon="Close"
                @change="changeAccessHttps(row)"
              />

              <el-popover
                :title="$t('upms.h5portaldomain.enableHttpsLinkAccess')"
                :width="550"
                trigger="hover"
                placement="top"
              >
                <template #reference>
                  <el-icon class="ml-2">
                    <Warning />
                  </el-icon>
                </template>
                <div>
                  <div>
                    <el-link
                      type="primary"
                      :href="'https://' + row.id"
                      target="_blank"
                      >https://{{ row.id }}</el-link
                    >
                  </div>
                  <div>
                    <el-link
                      type="primary"
                      :href="'https://www.' + row.id"
                      target="_blank"
                      >https://www.{{ row.id }}</el-link
                    >
                  </div>
                  <div>
                    <div>
                      {{ $t("upms.h5portaldomain.sslCertificateGuide") }}
                    </div>
                    <el-image
                      src="/img/h5portaldomain/pemkey-tip.png"
                      style="width: 530px; height: 300px"
                      :preview-src-list="['/img/h5portaldomain/pemkey-tip.png']"
                      :preview-teleported="true"
                      fit="cover"
                    />
                  </div>
                </div>
              </el-popover>
            </div>
            <div class="items-center">
              <div class="flex justify-center items-center">
                <el-tag
                  :type="row.havSslCert ? 'success' : 'danger'"
                  size="small"
                >
                  <label v-if="row.havSslCert"
                    ><el-icon> <Check /> </el-icon
                    >{{ $t("upms.h5portaldomain.uploaded") }}</label
                  >
                  <label v-else
                    ><el-icon> <Close /> </el-icon
                    >{{ $t("upms.h5portaldomain.notUploaded") }}</label
                  >{{ $t("upms.h5portaldomain.pemCertificate") }}</el-tag
                >
                <el-upload
                  accept=".pem"
                  :action="uploadFileUrl"
                  :headers="headers"
                  :data="{ id: row.id }"
                  :limit="1"
                  :on-success="uploadSuccess"
                  :before-upload="beforeUpload"
                  ><el-button type="primary" size="small" link
                    ><el-icon> <Upload /> </el-icon
                    >{{ $t("upms.h5portaldomain.upload") }}</el-button
                  >
                </el-upload>
              </div>
              <div class="flex justify-center items-center">
                <el-tag
                  :type="row.havSslCertKey ? 'success' : 'danger'"
                  size="small"
                >
                  <label v-if="row.havSslCertKey"
                    ><el-icon> <Check /> </el-icon
                    >{{ $t("upms.h5portaldomain.uploaded") }}</label
                  >
                  <label v-else
                    ><el-icon> <Close /> </el-icon
                    >{{ $t("upms.h5portaldomain.notUploaded") }}</label
                  >{{ $t("upms.h5portaldomain.keyCertificate") }}</el-tag
                >

                <el-upload
                  accept=".key"
                  :action="uploadFileUrl"
                  :headers="headers"
                  :data="{ id: row.id }"
                  :limit="1"
                  :on-success="uploadSuccess"
                  :before-upload="beforeUpload"
                  ><el-button type="primary" size="small" link
                    ><el-icon> <Upload /> </el-icon
                    >{{ $t("upms.h5portaldomain.upload") }}</el-button
                  >
                </el-upload>
              </div>
            </div>
          </div>
        </template>
        <template #isAutoHttps="{ row }">
          <div v-if="!tableLoading" class="flex justify-center items-center">
            <el-switch
              v-model="row.isAutoHttps"
              style="
                --el-switch-on-color: #13ce66;
                --el-switch-off-color: #ff4949;
              "
              inline-prompt
              active-icon="Check"
              inactive-icon="Close"
              @change="changeAutoAccessHttps(row)"
            />
            <el-popover
              :title="$t('upms.h5portaldomain.autoRedirectToHttps')"
              :width="550"
              trigger="hover"
              placement="top"
            >
              <template #reference>
                <el-icon class="ml-2">
                  <Warning />
                </el-icon>
              </template>
              <div>
                <div>
                  {{ $t("upms.h5portaldomain.automaticallyRedirect")
                  }}<el-link
                    type="primary"
                    :href="'http://' + row.id"
                    target="_blank"
                    >http://{{ row.id }}</el-link
                  >{{ $t("upms.h5portaldomain.willRedirectTo")
                  }}<el-link
                    type="primary"
                    :href="'https://' + row.id"
                    target="_blank"
                    >https://{{ row.id }}</el-link
                  >
                </div>
                <div class="text-left">
                  {{ $t("upms.h5portaldomain.automaticallyRedirect")
                  }}<el-link
                    type="primary"
                    :href="'http://www.' + row.id"
                    target="_blank"
                    >http://www.{{ row.id }}</el-link
                  >{{ $t("upms.h5portaldomain.willRedirectTo")
                  }}<el-link
                    type="primary"
                    :href="'https://www.' + row.id"
                    target="_blank"
                    >https://www.{{ row.id }}</el-link
                  >
                </div>
              </div>
            </el-popover>
          </div>
        </template>
      </avue-crud>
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
  openProtocol,
  closeProtocol,
  httpToHttpsOn,
  httpToHttpsOff,
  defaultDomain
} from "@/api/upms/h5portaldomain";
import { tableOption } from "@/const/crud/upms/h5portaldomain";
import { getToken, getSwitchTenantId } from "@/utils/auth";

export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      defaultPcDomain: "",
      defaultH5Domain: "",
      type: "1",
      form: {
        type: "1"
      },
      tableData: [],
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 10,
        ascs: "",
        descs: "is_default"
      },
      paramsSearch: {},
      tableLoading: false,
      tableOption: tableOption,
      showAdd: false,
      showResetDomain: false,
      domainTotal: 0,
      uploadFileUrl: "/upms/h5portaldomain/ssl/upload",
      headers: {
        Authorization: "Bearer " + getToken().access_token,
        "switch-tenant-id": getSwitchTenantId()
      }
    });

    // 表格按钮权限
    const permissionList = computed(() => {
      const permissions = usePermissionStoreHook()?.permissions;
      return {
        addBtn: !!permissions["sys:h5portaldomain:add"],
        delBtn: !!permissions["sys:h5portaldomain:del"],
        editBtn: !!permissions["sys:h5portaldomain:edit"],
        viewBtn: !!permissions["sys:h5portaldomain:get"]
      };
    });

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

    function getPageF(page, params?: any) {
      data.tableLoading = true;
      setTimeout(() => {
        getPage(
          Object.assign(
            {
              current: page.currentPage,
              size: page.pageSize,
              descs: data.page.descs,
              ascs: data.page.ascs,
              type: data.type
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
            data.domainTotal = response.data.total;
            getDomainTotal();
          })
          .catch(() => {
            data.tableLoading = false;
          });
      }, 1000);
    }

    // 获取域总个数
    function getDomainTotal() {
      data.showResetDomain = false;
      if (data.domainTotal < 10) {
        data.showAdd = true;
        if (data.domainTotal == 0) {
          data.showResetDomain = true;
        } else {
          let hasDefaultDomain = false;
          data.tableData.map(item => {
            if (item.isDefault == "1") {
              hasDefaultDomain = true;
              if (item.type == 1) {
                data.defaultPcDomain = item.id;
              } else {
                data.defaultH5Domain = item.id;
              }
            }
          });
          if (!hasDefaultDomain) {
            data.showResetDomain = true;
          }
        }
      } else {
        data.showAdd = false;
      }
    }

    /**
     * @title 设置默认域名
     * @param type 1:PC端 2:移动端
     */
    function setDefaultDomain() {
      defaultDomain(data.type)
        .then(() => {
          getPageF(data.page);
        })
        .catch(() => {});
    }
    /**
     * @title 数据删除
     * @param row 为当前的数据
     * @param index 为当前删除数据的行数
     *
     **/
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
        })
        .catch(function () {});
    }
    /**
     * @title 数据更新
     * @param row 为当前的数据
     * @param index 为当前更新数据的行数
     * @param done 为表单关闭函数
     *
     **/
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
    /**
     * @title 数据添加
     * @param row 为当前的数据
     * @param done 为表单关闭函数
     *
     **/
    async function handleSave(row, done, loading) {
      row.isDefault = null;
      await getDomainTotal();
      if (data.domainTotal >= 10) {
        proxy.$message({
          showClose: true,
          message: proxy.$t("upms.h5portaldomain.maxDomainExceeded"),
          type: "info"
        });
        loading();
        return;
      }
      //如果是www.开头就删除
      if (row.id.indexOf("www.") == 0) {
        row.id = row.id.replace("www.", "");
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
        })
        .catch(() => {
          loading();
        });
    }
    function refreshChange() {
      getPageF(data.page);
    }

    /**
     * 是否开启http
     * @param row   当前数据
     */
    function changeAccessHttp(row) {
      if (row && row.id) {
        //先判断isAutoHttps是否关闭
        if (row.isAutoHttps && !row.isAccessHttp) {
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.h5portaldomain.pleaseCloseHttpToHttps"),
            type: "warning"
          });
          row.isAccessHttp = !row.isAccessHttp;
          return;
        }
        proxy
          .$confirm(
            `${proxy.$t("upms.h5portaldomain.confirm")}${
              row.isAccessHttp
                ? proxy.$t("upms.h5portaldomain.enable")
                : proxy.$t("upms.h5portaldomain.disable")
            }http${proxy.$t("upms.h5portaldomain.ma")}？`,
            proxy.$t("commons.tip"),
            {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            }
          )
          .then(function () {
            if (row.isAccessHttp) {
              openProtocol(row.id, "http");
            } else {
              closeProtocol(row.id, "http");
            }
            getPageF(data.page);
          })
          .catch(() => {
            row.isAccessHttp = !row.isAccessHttp;
          });
      }
    }
    /**
     * 是否开启https
     * @param row   当前数据
     */
    function changeAccessHttps(row) {
      if (row && row.id) {
        //先判断isAutoHttps是否关闭
        if (row.isAutoHttps && !row.isAccessHttps) {
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.h5portaldomain.pleaseCloseHttpToHttps"),
            type: "warning"
          });
          row.isAccessHttps = !row.isAccessHttps;
          return;
        }
        // 如果开启https必须先上传文件
        if (row.isAccessHttps && (!row.havSslCert || !row.havSslCertKey)) {
          proxy.$message({
            showClose: true,
            message: proxy.$t("upms.h5portaldomain.fileNotUploaded"),
            type: "warning"
          });
          row.isAccessHttps = !row.isAccessHttps;
          return;
        }
        proxy
          .$confirm(
            `${proxy.$t("upms.h5portaldomain.confirm")}${
              row.isAccessHttps
                ? proxy.$t("upms.h5portaldomain.enable")
                : proxy.$t("upms.h5portaldomain.disable")
            }https${proxy.$t("upms.h5portaldomain.ma")}？`,
            proxy.$t("commons.tip"),
            {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            }
          )
          .then(function () {
            if (row.isAccessHttps) {
              openProtocol(row.id, "https");
            } else {
              closeProtocol(row.id, "https");
            }
            getPageF(data.page);
          })
          .catch(() => {
            row.isAccessHttps = !row.isAccessHttps;
          });
      }
    }
    /**
     * 是否自动https
     * @param row   当前数据
     */
    function changeAutoAccessHttps(row) {
      //先判断http是否开启
      if (!row.isAccessHttp && row.isAutoHttps) {
        proxy.$message({
          showClose: true,
          message: proxy.$t("upms.h5portaldomain.httpNotEnabled"),
          type: "warning"
        });
        row.isAutoHttps = !row.isAutoHttps;
        return;
      }
      //先判断https是否开启
      if (!row.isAccessHttps && row.isAutoHttps) {
        proxy.$message({
          showClose: true,
          message: proxy.$t("upms.h5portaldomain.httpsNotEnabled"),
          type: "warning"
        });
        row.isAutoHttps = !row.isAutoHttps;
        return;
      }
      if (row && row.id) {
        proxy
          .$confirm(
            `${proxy.$t("upms.h5portaldomain.confirm")}${
              row.isAutoHttps
                ? proxy.$t("upms.h5portaldomain.enable")
                : proxy.$t("upms.h5portaldomain.disable")
            }${proxy.$t("upms.h5portaldomain.auto")}https${proxy.$t("upms.h5portaldomain.ma")}?`,
            proxy.$t("commons.tip"),
            {
              confirmButtonText: proxy.$t("commons.confirm"),
              cancelButtonText: proxy.$t("commons.cancel"),
              type: "warning"
            }
          )
          .then(function () {
            if (row.isAutoHttps) {
              httpToHttpsOn(row.id);
            } else {
              httpToHttpsOff(row.id);
            }
            getPageF(data.page);
          })
          .catch(() => {
            row.isAutoHttps = !row.isAutoHttps;
          });
      }
    }

    const beforeUpload = rawFile => {
      if (rawFile.size / 1024 > 100) {
        proxy.$message.error(proxy.$t("upms.h5portaldomain.sizeLimitExceeded"));
        return false;
      }
      return true;
    };
    // 上传文件成功刷新
    function uploadSuccess(res) {
      if (res.link) {
        proxy.$message({
          showClose: true,
          message: proxy.$t("upms.h5portaldomain.uploadSuccess"),
          type: "success"
        });
        getPageF(data.page);
      } else {
        proxy.$message({
          showClose: true,
          message: proxy.$t("upms.h5portaldomain.uploadFailed") + res,
          type: "error"
        });
      }
    }

    //   tab切换
    function handleClickTab(tab) {
      data.type = tab.paneName;
      data.page.currentPage = 1;
      getPageF(data.page);
    }

    //   tab切换
    function beforeOpen(done, type) {
      if (type == "add") {
        data.form.type = data.type;
      }
      done();
    }
    return {
      ...toRefs(data),
      permissionList,
      searchChange,
      sortChange,
      getPageF,
      handleClickTab,
      getDomainTotal,
      setDefaultDomain,
      handleSave,
      handleUpdate,
      handleDel,
      refreshChange,
      beforeOpen,
      beforeUpload,
      uploadSuccess,
      changeAutoAccessHttps,
      changeAccessHttps,
      changeAccessHttp
    };
  }
};
</script>
<style lang="scss" scoped>
:deep(.el-upload-list) {
  margin-top: 0 !important;
  margin-bottom: 0 !important;
}
</style>
