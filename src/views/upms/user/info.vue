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
    <el-tabs v-model="switchStatus" type="border-card" @tab-change="switchTab">
      <el-tab-pane :label="$t('upms.user.basicInfo')" name="userManager">
        <br />
        <el-row>
          <el-col :span="12">
            <el-form
              v-if="switchStatus === 'userManager'"
              ref="ruleFormRef"
              :model="ruleForm"
              :rules="rulesBase"
              label-width="100px"
            >
              <el-form-item :label="$t('upms.user.username')" prop="username">
                <el-input v-model="ruleForm.username" type="text" disabled />
              </el-form-item>
              <el-form-item
                :label="$t('upms.user.organization')"
                prop="organId"
              >
                <avue-input-tree
                  v-model:value="ruleForm.organId"
                  type="tree"
                  :placeholder="$t('upms.user.selectOrg')"
                  :dic="treeOrganData"
                  :props="organProps"
                  disabled
                />
              </el-form-item>
              <el-form-item :label="$t('upms.user.phone')" prop="phone">
                <el-row>
                  <el-col :span="20" style="padding-right: 20px">
                    <el-input
                      v-model="phone"
                      :placeholder="$t('upms.user.bindMobile')"
                      disabled
                    />
                  </el-col>
                  <el-col v-if="phone" :span="3">
                    <el-button @click="showBindPhone('3')">{{
                      $t("upms.user.unbind")
                    }}</el-button>
                  </el-col>
                  <el-col v-if="!phone" :span="3">
                    <el-button @click="showBindPhone('2')">{{
                      $t("upms.user.bindPhone")
                    }}</el-button>
                  </el-col>
                </el-row>
              </el-form-item>
              <el-form-item :label="$t('upms.user.nickname')" prop="nickName">
                <el-input
                  v-model="ruleForm.nickName"
                  :placeholder="$t('upms.user.enterNickname')"
                />
              </el-form-item>
              <el-form-item :label="$t('upms.user.email')" prop="email">
                <el-input
                  v-model="ruleForm.email"
                  :placeholder="$t('upms.user.enterEmail')"
                />
              </el-form-item>
              <el-form-item label="">
                <avue-form
                  v-model="ruleForm"
                  :option="optionAvatar"
                  :upload-after="handleAvatarSuccess"
                />
              </el-form-item>
              <el-form-item>
                <div class="text-center w-[100%]">
                  <el-button
                    type="primary"
                    :loading="loading"
                    @click="submitForm(ruleFormRef)"
                    ><el-icon class="mr-2"> <Check /> </el-icon
                    >{{ $t("commons.submit") }}
                  </el-button>
                </div>
              </el-form-item>
            </el-form>
          </el-col>
        </el-row>
      </el-tab-pane>
      <el-tab-pane :label="$t('upms.user.changePwd')" name="passwordManager">
        <div class="py-[20px] px-[10px]">
          <el-form
            v-if="switchStatus === 'passwordManager'"
            ref="ruleFormPwdRef"
            :model="ruleForm"
            :rules="rules"
            label-width="100px"
          >
            <el-form-item :label="$t('upms.user.oldPwd')" prop="password">
              <el-input v-model="ruleForm.password" type="password" />
            </el-form-item>
            <el-form-item :label="$t('upms.user.password')" prop="newpassword1">
              <el-input v-model="ruleForm.newpassword1" type="password" />
            </el-form-item>
            <el-form-item
              :label="$t('upms.user.confirmPwd')"
              prop="newpassword2"
            >
              <el-input v-model="ruleForm.newpassword2" type="password" />
            </el-form-item>
            <el-form-item>
              <div class="text-center w-[100%]">
                <el-button
                  type="primary"
                  :loading="loading"
                  @click="submitForm(ruleFormPwdRef)"
                  ><el-icon class="mr-2"> <Check /> </el-icon
                  >{{ $t("commons.submit") }}
                </el-button>
              </div>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>
      <el-tab-pane
        :label="$t('upms.user.thirdPartyLogin')"
        name="thirdPartyManager"
        class="thirdparty-container"
      >
        <div class="box">
          <span>
            <FontIcon
              class="thirdparty-icon"
              style="color: #2bb673"
              icon="jl_wechat"
            />
          </span>
          <p>
            <el-link
              v-if="!userInfo.wxOpenid"
              type="primary"
              @click="handleBindThirdParty('WX')"
              >{{ $t("upms.user.bindWechat") }}</el-link
            >
            <el-link
              v-if="userInfo.wxOpenid"
              type="danger"
              @click="handleUnBindThirdParty('WX')"
              >{{ $t("upms.user.unbindWechat") }}</el-link
            >
          </p>
        </div>
        <div class="box">
          <span class="">
            <IconifyIconOnline
              icon="fa:qq"
              class="thirdparty-icon"
              style="color: #2d8cf0"
            />
          </span>
          <p>
            <el-link
              v-if="!userInfo.qqOpenid"
              type="primary"
              @click="handleBindThirdParty('QQ')"
              >{{ $t("upms.user.bindQQ") }}</el-link
            >
            <el-link
              v-if="userInfo.qqOpenid"
              type="danger"
              @click="handleUnBindThirdParty('QQ')"
              >{{ $t("upms.user.unbindQQ") }}</el-link
            >
          </p>
        </div>
      </el-tab-pane>
      <el-tab-pane :label="$t('upms.user.operLog')" name="logManager">
        <basic-container>
          <avue-crud
            ref="crud"
            v-model:page="page"
            :data="tableData"
            :table-loading="tableLoading"
            :option="tableOption"
            :permission="permissionList"
            @on-load="getPageF"
            @search-change="searchChange"
            @refresh-change="refreshChange"
            @sort-change="sortChange"
            @row-del="handleDel"
          />
        </basic-container>
      </el-tab-pane>
      <el-tab-pane :label="$t('upms.user.log')" name="logloginManager">
        <basic-container>
          <avue-crud
            v-model:page="page2"
            :data="tableData2"
            :table-loading="tableLoading2"
            :option="tableOption2"
            :permission="permissionList2"
            @on-load="getPage2F"
            @search-change="searchChange2"
            @refresh-change="refreshChange2"
            @sort-change="sortChange2"
            @row-del="handleDel2"
          />
        </basic-container>
      </el-tab-pane>
    </el-tabs>
    <el-dialog
      v-model="dialogBindPhone"
      :title="
        doType == '2'
          ? $t('upms.user.bindMobileShort')
          : $t('upms.user.unbindMobile')
      "
      :close-on-click-modal="false"
      width="30%"
    >
      <code-phone :type="doType" :phone="phone" @handleDone="handleBindPhone" />
    </el-dialog>
  </div>
</template>
<script lang="ts">
import { http } from "@/utils/http";
import website from "@/config/website";
import { getCurrentInstance, computed, reactive, toRefs, ref } from "vue";
import { fetchTree } from "@/api/upms/organ";
import { delObj, getPage } from "@/api/upms/log";
import { tableOption } from "@/const/crud/upms/log";
import { tableOption as tableOption2 } from "@/const/crud/upms/loglogin";
import { getPage as getPage2, delObj as delObj2 } from "@/api/upms/loglogin";
import { editObj, bindPhone } from "@/api/upms/user";
import { openWindow } from "@/utils/auth";
import { wxAppId, qqClientId } from "@/config/env";
import { useUserStoreHook } from "@/store/modules/user";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { filterForm } from "@/utils/gcbd-util";
import CodePhone from "@/components/code-phone/index.vue";
export default {
  name: "UserInfo",
  components: {
    CodePhone
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const validatePass = (rule, value, callback) => {
      if (data.ruleForm.password && data.ruleForm.password !== "") {
        if (value !== data.ruleForm.newpassword1) {
          callback(new Error(proxy.$t("upms.user.pwdNotMatch")));
        } else {
          callback();
        }
      } else {
        callback(new Error(proxy.$t("commons.notNull")));
      }
    };
    const data = reactive({
      tableData: [],
      page: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      },
      tableLoading: false,
      tableOption: tableOption,
      tableData2: [],
      page2: {
        total: 0,
        currentPage: 1,
        pageSize: 20,
        ascs: "",
        descs: "create_time"
      },
      tableLoading2: false,
      tableOption2: tableOption2,
      treeOrganData: [],
      organProps: {
        label: "name",
        value: "id"
      },
      optionAvatar: {
        emptyBtn: false,
        submitBtn: false,
        labelWidth: 120,
        column: [
          {
            prop: "avatar",
            type: "upload",
            listType: "picture-img",
            action: "/upms/file/upload?fileType=image&dir=user/",
            fileSize: website.limitUploadImageSize * 1000,
            labelTip: proxy.$t("mall.material.uplaodFileSizeTip", {
              size: website.limitUploadImageSize
            }),
            propsHttp: {
              res: "link"
            },
            loadText: proxy.$t("upms.user.uploading"),
            span: 24,
            accept: "image/png, image/jpeg"
          }
        ]
      },
      switchStatus: "",
      show: false,
      phone: "",
      ruleForm: {
        id: "",
        organId: "",
        username: "",
        password: "",
        newpassword1: "",
        newpassword2: "",
        avatar: "",
        email: "",
        nickName: ""
      },
      rulesBase: {
        username: [
          {
            required: true,
            message: proxy.$t("upms.user.usernameRequired"),
            trigger: "blur"
          }
        ],
        nickName: [
          {
            required: true,
            message: proxy.$t("commons.notNull", [proxy.$t("upms.user.nickname")]),
            trigger: "blur"
          }
        ]
      },
      rules: {
        password: [
          {
            required: true,
            min: 6,
            message: proxy.$t("upms.user.oldPwdReq"),
            trigger: "change"
          }
        ],
        newpassword1: [
          {
            required: true,
            min: 6,
            message: proxy.$t("upms.user.min6Chars"),
            trigger: "change"
          }
        ],
        newpassword2: [
          {
            required: true,
            validator: validatePass,
            trigger: "blur"
          }
        ]
      },
      dialogBindPhone: false,
      doType: null
    });
    const loading = ref(false);
    const ruleFormPwdRef = ref();
    const ruleFormRef = ref();
    const userInfo = computed(() => {
      return useUserStoreHook().userInfo;
    });
    (() => {
      data.ruleForm.id = userInfo.value.id;
      data.ruleForm.organId = userInfo.value.organId;
      data.ruleForm.username = userInfo.value.username;
      data.phone = userInfo.value.phone;
      data.ruleForm.email = userInfo.value.email;
      data.ruleForm.nickName = userInfo.value.nickName;
      data.ruleForm.avatar =
        userInfo.value.avatar != null ? userInfo.value.avatar : "";
      data.switchStatus = "userManager";
      handleOrgan();
    })();

    const permissions = usePermissionStoreHook().permissions;
    const permissionList = computed(() => {
      return {
        delBtn: permissions["sys:log:del"] ? true : false
      };
    });
    const permissionList2 = computed(() => {
      return {
        addBtn: permissions["sys:loglogin:add"] ? true : false,
        delBtn: permissions["sys:loglogin:del"] ? true : false,
        editBtn: permissions["sys:loglogin:edit"] ? true : false,
        viewBtn: permissions["sys:loglogin:get"] ? true : false
      };
    });

    function handleUnBindThirdParty(type) {
      proxy
        .$confirm(
          proxy.$t("upms.user.confirmUnbind"),
          proxy.$t("commons.tip"),
          {
            confirmButtonText: proxy.$t("commons.confirm"),
            cancelButtonText: proxy.$t("commons.cancel"),
            type: "warning"
          }
        )
        .then(function () {
          http
            .request("put", "/upms/user/thridparty/unbind", {
              params: {
                type
              }
            })
            .then(() => {
              proxy.$alert(
                proxy.$t("upms.user.unbindSucc"),
                proxy.$t("commons.success"),
                {
                  confirmButtonText: proxy.$t("commons.confirm")
                }
              );
              useUserStoreHook().setUserInfoAction();
            });
        });
    }

    function handleBindThirdParty(type) {
      let appid, client_id, url;
      const redirect_uri = encodeURIComponent(
        window.location.origin + "/#/authredirect"
      );
      if (type === "WX") {
        appid = wxAppId;
        url =
          "https://open.weixin.qq.com/connect/qrconnect?appid=" +
          appid +
          "&redirect_uri=" +
          redirect_uri +
          "&state=WX_BIND&response_type=code&scope=snsapi_login#wechat_redirect";
      } else if (type === "QQ") {
        client_id = qqClientId;
        url =
          "https://graph.qq.com/oauth2.0/authorize?response_type=code&state=QQ_BIND&client_id=" +
          client_id +
          "&redirect_uri=" +
          redirect_uri;
      }

      proxy
        .$confirm(
          proxy.$t("upms.user.authNewWindow"),
          proxy.$t("upms.user.confirmInfo"),
          {
            distinguishCancelAndClose: true,
            confirmButtonText: proxy.$t("upms.user.authSuccess"),
            cancelButtonText: proxy.$t("upms.user.authFail")
          }
        )
        .then(() => {
          useUserStoreHook().setUserInfoAction();
        })
        .catch(() => {
          useUserStoreHook().setUserInfoAction();
        });
      openWindow(url, type, 540, 540);
    }

    function handleBindPhone(loginForm, type) {
      bindPhone(
        Object.assign(
          {
            id: data.ruleForm.id,
            doType: type
          },
          loginForm
        )
      ).then(response => {
        if (response.code == 0) {
          let message = "";

          if (type == "2") {
            data.phone = loginForm.phone;
            message = proxy.$t("upms.user.bindSuccess");
          } else {
            data.phone = null;
            message = proxy.$t("upms.user.unbindSucc");
          }

          data.dialogBindPhone = false;
          useUserStoreHook().setUserInfoAction();
          proxy.$notify({
            title: proxy.$t("commons.success"),
            message: message,
            type: "success",
            duration: 2000
          });
        }
      });
    }

    function showBindPhone(doType) {
      data.doType = doType;
      data.dialogBindPhone = true;
    }

    function handleOrgan() {
      fetchTree().then(response => {
        data.treeOrganData = response.data;
      });
    }

    function switchTab(name) {
      data.switchStatus = name;
    }

    function submitForm(formEl) {
      loading.value = true;
      if (!formEl) return;
      formEl.validate(valid => {
        if (valid) {
          editObj(filterForm(data.ruleForm))
            .then(response => {
              loading.value = false;
              if (response.data) {
                proxy.$notify({
                  title: proxy.$t("commons.success"),
                  message: proxy.$t("commons.updateSuccess"),
                  type: "success",
                  duration: 2000
                });

                if (data.switchStatus === "passwordManager") {
                  useUserStoreHook().logOut();
                  location.reload();
                }
              } else {
                proxy.$notify({
                  title: proxy.$t("upms.user.failure"),
                  message: response.data.msg,
                  type: "error",
                  duration: 2000
                });
              }
            })
            .catch(() => {
              loading.value = false;
              proxy.$notify({
                title: proxy.$t("upms.user.failure"),
                message: proxy.$t("upms.user.modifyFail"),
                type: "error",
                duration: 2000
              });
            });
        } else {
          loading.value = false;
          return false;
        }
      });
    }

    function handleAvatarSuccess(res, done) {
      data.ruleForm.avatar = res;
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
      getPage(
        Object.assign(
          {
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page.descs,
            ascs: data.page.ascs,
            createId: userInfo.value.id
          },
          params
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
          getPageF(data.page);
          proxy.$message({
            showClose: true,
            message: proxy.$t("commons.delSuccess"),
            type: "success"
          });
        })
        .catch(function () {});
    }

    function searchChange(form, done) {
      getPageF(data.page, form);
      done();
    }

    function refreshChange() {
      getPageF(data.page);
    }

    function searchChange2(params, done) {
      params = filterForm(params);
      data.page2.currentPage = 1;
      getPage2F(data.page2, params);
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
            current: page.currentPage,
            size: page.pageSize,
            descs: data.page2.descs,
            ascs: data.page2.ascs,
            createId: userInfo.value.id
          },
          params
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

    function handleDel2(row) {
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

    function refreshChange2() {
      getPage2F(data.page2);
    }

    return {
      ...toRefs(data),
      loading,
      ruleFormPwdRef,
      ruleFormRef,
      userInfo,
      permissions,
      permissionList,
      permissionList2,
      handleUnBindThirdParty,
      handleBindThirdParty,
      handleBindPhone,
      showBindPhone,
      handleOrgan,
      switchTab,
      submitForm,
      handleAvatarSuccess,
      sortChange,
      getPageF,
      handleDel,
      searchChange,
      refreshChange,
      searchChange2,
      sortChange2,
      getPage2F,
      handleDel2,
      refreshChange2
    };
  }
};
</script>
<style lang="scss" scoped>
.avatar-uploader .el-upload {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
}

.avatar-uploader .el-upload:hover {
  border-color: #165dff;
}

.thirdparty-container {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin: 20px 0;

  .box {
    text-align: center;
    cursor: pointer;
  }

  .iconfont {
    font-size: 30px;
    color: #fff;
  }

  .container {
    $height: 50px;

    display: inline-block;
    width: $height;
    height: $height;
    margin-bottom: 10px;
    line-height: $height;
    text-align: center;
    border-radius: 4px;
  }

  .title {
    text-align: center;
  }
}

.thirdparty-icon {
  width: 36px;
  height: 36px;
  margin: auto;
  margin-bottom: 10px;
}
</style>
