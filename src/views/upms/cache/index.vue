<!--
  - Copyright (C) 2024
  - All rights reserved, Designed By GcbdNovaX
  - 注意：
  - 本软件为www.gzdata.com.cn开发研制，未经购买不得使用
  - 购买后可获得全部源代码（禁止转卖、分享、上传到码云、github等开源平台）
  - 一经发现盗用、分享等行为，将追究法律责任，后果自负
-->
<template>
  <div class="app-container" style="background-color: #fff">
    <el-row>
      <el-col :span="24" class="card-box">
        <el-card shadow="never" style="border: none">
          <template v-slot:header>
            <div><span>基本信息</span></div>
          </template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%">
              <tbody>
                <tr>
                  <td>
                    <div class="cell">Redis版本</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.redis_version }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">运行模式</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{
                        cache.info.redis_mode == "standalone" ? "单机" : "集群"
                      }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">端口</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.tcp_port }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">客户端数</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.connected_clients }}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div class="cell">运行时间(天)</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.uptime_in_days }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">使用内存</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.used_memory_human }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">使用CPU</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{
                        parseFloat(cache.info.used_cpu_user_children).toFixed(2)
                      }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">内存配置</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.maxmemory_human }}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div class="cell">AOF是否开启</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.aof_enabled == "0" ? "否" : "是" }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">RDB是否成功</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.rdb_last_bgsave_status }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">Key数量</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.dbSize">
                      {{ cache.dbSize }}
                    </div>
                  </td>
                  <td>
                    <div class="cell">网络入口/出口</div>
                  </td>
                  <td>
                    <div class="cell" v-if="cache.info">
                      {{ cache.info.instantaneous_input_kbps }}kps/{{
                        cache.info.instantaneous_output_kbps
                      }}kps
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="12" class="card-box">
        <el-card shadow="never" style="border: none">
          <template v-slot:header>
            <div><span>命令统计</span></div>
          </template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <div ref="commandstats" style="height: 420px" />
          </div>
        </el-card>
      </el-col>

      <el-col :span="12" class="card-box">
        <el-card shadow="never" style="border: none">
          <template v-slot:header>
            <div>
              <span>内存信息</span>
            </div>
          </template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <div ref="usedmemory" style="height: 420px" />
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script lang="ts">
import { getCurrentInstance, ref, reactive, toRefs } from "vue";
import { getCache } from "@/api/upms/cache";
import * as echarts from "echarts";
export default {
  setup() {
    const { proxy } = getCurrentInstance();
    const data = reactive({
      loading: null,
      commandstats: null,
      usedmemory: null,
      cache: {
        info: null,
        commandStats: [],
        dbSize: 0
      }
    });
    const usedmemory = ref(null);
    const commandstats = ref(null);

    (() => {
      getList();
      openLoading();
    })();

    function getList() {
      getCache().then(response => {
        data.cache = response.data;
        data.loading.close();
        data.commandstats = echarts.init(commandstats.value, "macarons");
        data.commandstats.setOption({
          tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b} : {c} ({d}%)"
          },
          series: [
            {
              name: "命令",
              type: "pie",
              roseType: "radius",
              radius: [15, 95],
              center: ["50%", "38%"],
              data: response.data.commandStats,
              animationEasing: "cubicInOut",
              animationDuration: 1000
            }
          ]
        });
        data.usedmemory = echarts.init(usedmemory.value, "macarons");
        data.usedmemory.setOption({
          tooltip: {
            formatter: "{b} <br/>{a} : " + data.cache.info.used_memory_human
          },
          series: [
            {
              name: "峰值",
              type: "gauge",
              min: 0,
              max: 1000,
              detail: {
                formatter: data.cache.info.used_memory_human
              },
              data: [
                {
                  value: parseFloat(data.cache.info.used_memory_human),
                  name: "内存消耗"
                }
              ]
            }
          ]
        });
      });
    }

    function openLoading() {
      data.loading = proxy.$loading({
        lock: true,
        text: "Loading",
        background: "rgba(0, 0, 0, 0.7)"
      });
    }

    return { ...toRefs(data), getList, openLoading, commandstats, usedmemory };
  }
};
</script>
