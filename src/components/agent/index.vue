<template>
  <div class="agent-container">
    <div ref="left" class="agent-left">
      <div class="agent-left-title" @click="showHistory">历史记录</div>
      <div class="newChat" @click="newCall">
        <img :src="x" alt="" style="margin-right: 8px" />
        新对话
      </div>
    </div>
    <div class="agent-mid">
      <div class="agentt-mid-wrap">
        <div ref="chatBotMessage" class="agent-mid-top">
          <!-- <img :src="agentImg" alt="" style="height: 50px; width: 50px" />
          <div v-for="i in 500" :key="i">123</div> -->
          <div>
            <div class="flex" style="align-items: center; margin-bottom: 13px">
              <img :src="agentImg" alt="" class="chatPhoto" />
              <p class="chatName">国资监管AI助手</p>
            </div>
            <div class="chatBotMessageDiv">
              <p class="message">Hi，我是国资监管AI助手</p>
              <p class="messageTitle">关于国资监管的任何问题都可以问我哦~</p>
              <div class="messageText">年度投资计划在哪里填报？</div>
              <div class="messageText">三重一大需要填报那些数据？</div>
              <div class="messageText">国资监管政策有哪些？</div>
            </div>
          </div>
        </div>
        <div class="agent-mid-btm">
          <div class="agent-mid-btm-wrap">
            <div class="textHidden">
              {{ textarea1 }}
            </div>
            <textarea
              v-model="textarea1"
              class="textarea"
              placeholder="请输入你想咨询的问题..."
            />
          </div>
          <img
            :src="enter"
            alt=""
            style="
              width: 36px;
              height: 36px;
              cursor: pointer;
              margin: 30px 15px 15px 0;
            "
          />
        </div>
      </div>
    </div>
    <div class="agent-right">
      <div class="agent-right-top padding">
        <div class="agent-right-top-title">AI应用</div>
        <div class="agent-right-top-list">
          <div
            v-for="item in AiList"
            :key="item.id"
            class="agent-right-top-item"
            :class="{ activeColor: item.id === AiListNum }"
            @click="handleAiClick(item)"
          >
            <div>{{ item.name }}</div>
          </div>
        </div>
      </div>
      <div class="agent-right-btm padding">
        <div class="agent-right-btm-title">
          <div class="title" @click="SSE">热门问题</div>
          <div class="hyp" @click="close">换一批</div>
        </div>
        <div>321</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import agentImg from "@/assets/appcenter/agentImg.png";
import x from "@/assets/appcenter/x.png";
import enter from "@/assets/appcenter/enter.png";
const chatBotMessage = ref(null);
const textarea1 = ref("");
const eventSource = ref(null);
// 点击新对话后重置
const welcomeHtml = `<div>\n  <div class=\"flex\" style=\"align-items: center; margin-bottom: 13px\">\n    <img src=\"${agentImg}\" alt=\"\" class=\"chatPhoto\" />\n    <p class=\"chatName\">国资监管AI助手</p>\n  </div>\n  <div class=\"chatBotMessageDiv\">\n    <p class=\"message\">Hi，我是国资监管AI助手</p>\n    <p class=\"messageTitle\">关于国资监管的任何问题都可以问我哦~</p>\n    <div class=\"messageText\">年度投资计划在哪里填报？</div>\n    <div class=\"messageText\">三重一大需要填报那些数据？</div>\n    <div class=\"messageText\">国资监管政策有哪些？</div>\n  </div>\n</div>`;
const newCall = () => {
  chatBotMessage.value.innerHTML = welcomeHtml;
};
const SSE = () => {
  if (eventSource.value == null) {
    eventSource.value = new EventSource("http://localhost:8080/events");
    const message = document.createElement("div");
    eventSource.value.onmessage = event => {
      message.className = "message" + event.lastEventId;
      chatBotMessage.value.appendChild(message);
      message.textContent += event.data;
      chatBotMessage.value.scrollTop = chatBotMessage.value.scrollHeight;
    };
  }
};
const close = () => {
  if (eventSource.value != null) {
    eventSource.value.close();
    eventSource.value = null;
    const message = document.createElement("div");
    message.textContent = "SSE关闭";
    chatBotMessage.value.appendChild(message);
  }
};
const left = ref(null);
// 隐藏历史记录
const history = ref(false);
const showHistory = () => {
  // if (!history.value) {
  //   left.value.style.width = "62px";
  //   history.value = true;
  // } else {
  //   left.value.style.width = "19.01%";
  //   history.value = false;
  // }
};
const AiListNum = ref(1);
const handleAiClick = item => {
  AiListNum.value = item.id;
};
const AiList = ref([
  {
    name: "企业填报指引 ",
    id: 1
  },
  {
    name: "企业填报指引 ",
    id: 2
  },
  {
    name: "企业填报指引 ",
    id: 3
  },
  {
    name: "企业填报指引 ",
    id: 4
  }
]);
</script>

<style lang="scss">
* {
  font-family: PingFang SC;
}
.agent-container {
  display: flex;
  // display: grid;
  // grid-template-columns: 1.5fr 6.5fr 2fr;
  height: 100%;
  box-sizing: border-box;
  .agent-left {
    flex-shrink: 0;
    width: 311px;
    padding: 0px 15px;
    height: 100%;
    background: #dfe5fa;
    box-sizing: border-box;
    .agent-left-title {
      text-align: center;
      height: 25px;
      font-size: 18px;
      font-weight: normal;
      line-height: 25px;
      letter-spacing: 0em;
      color: #303133;
      padding: 32px 0;
      box-sizing: content-box;
    }
    .newChat {
      width: 100%;
      padding: 20px 0 19px;
      height: 25px;
      box-sizing: content-box;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: PingFang SC;
      font-size: 18px;
      font-weight: 500;
      background: linear-gradient(90deg, #6247fb 0%, #4a8bfb 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      cursor: pointer;
      text-fill-color: transparent;
      // border-style: solid;
      // border: 1px solid;
      // border-image: linear-gradient(270deg, #4a8cfb 0%, #6246fb 100%) 1;
      // border-radius: 10px;

      position: relative;
      background-color: white; /* 内容背景色 */
      border-radius: 10px;

      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(270deg, #4a8cfb 0%, #6246fb 100%);
        border-radius: 10px;
        mask:
          linear-gradient(#fff 0 0) content-box,
          /* 保护内容区域 */ linear-gradient(#fff 0 0); /* 覆盖整个区域 */
        mask-composite: exclude; /* 关键！排除内容区域，只显示边框区域 */
        padding: 2px; /* 边框宽度 */
      }
    }
  }
  .agent-mid {
    flex: 1;
    height: 100%;
    // background: #f1effd;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;
    background-image: url("@/assets/appcenter/chatbackground.png");
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center center;

    .agentt-mid-wrap {
      position: absolute;
      height: 100%;
      padding: 20px;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      .agent-mid-top {
        height: 100%;
        overflow: auto;
        &::-webkit-scrollbar {
          display: block !important;
          width: 8px; /* 滚动条的宽度 */
          background: none; /* 滚动条轨道的背景色 */
        }
        &::-webkit-scrollbar-thumb {
          cursor: auto;
          background: #d9d9d9; /* 滚动条的背景色 */
          border-radius: 4px; /* 滚动条的圆角 */
        }
      }
      .agent-mid-btm {
        background-color: white;
        position: sticky;
        bottom: 0;
        height: auto;
        border-radius: 20px;
        max-height: 120px;
        flex-shrink: 0;
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: end;
        padding: 5px;
        overflow: hidden;
        margin-top: 15px;

        .agent-mid-btm-wrap {
          position: relative;
          height: 84px;
          padding: 0px 11px;
          box-sizing: content-box;
          overflow: hidden;
          width: 90%;

          .textarea {
            height: 84px;
            resize: none;
            width: 100%;
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            word-break: break-word;
            white-space: pre-wrap;
            line-height: 28px;
            font-size: 16px;
            overflow-y: scroll;
            padding: 5px 11px;
            &::-webkit-scrollbar {
              display: block !important;
              width: 0px;
              background: #fff;
            }
            &::-webkit-scrollbar-thumb {
              cursor: auto;
              background: #d9d9d9;
              border-radius: 4px;
            }
          }
          .textHidden {
            padding: 5px 0;
            visibility: hidden;
            pointer-events: none;
            height: 84px;
            width: 100%;
            // max-height: 110px;
            line-height: 28px;
            font-size: 16px;
            word-break: break-word;
            white-space: pre-wrap;
            overflow-y: scroll;
          }
        }
      }
    }
  }
  .agent-right {
    width: 388px;
    height: 100%;
    box-sizing: border-box;
    padding: 10px;
    background: #f3f5ff;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    .agent-right-top {
      height: 206px;
      overflow: auto;
      padding: 0 16px !important;
      box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.05);

      .agent-right-top-title {
        color: #303133;
        margin: 20px 0;
        height: 21px;
        font-size: 18px;
        font-weight: 500;
        line-height: normal;
        letter-spacing: 0em;
        font-size: 18px;
      }

      .agent-right-top-list {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;

        .agent-right-top-item {
          width: 154px;
          height: 54px;
          font-size: 14px;
          background: #fff;
          box-sizing: border-box;
          border: 1px solid #d2e7ff;
          text-align: center;
          margin-bottom: 16px;
          line-height: 54px;
          border-radius: 6px;
          cursor: pointer;
          &:hover {
            background: #f3f6ff;
            color: #536dfe;
          }
        }
      }
    }
    .agent-right-btm {
      height: calc(100% - 31.92% - 16px);
      background-color: burlywood;
      box-sizing: border-box;
      box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.05);
      .agent-right-btm-title {
        display: flex;
        justify-content: space-between;
        .title {
          height: 25px;
          font-size: 18px;
          font-weight: 500;
          line-height: normal;
          letter-spacing: 0em;
          color: #303133;
        }
        .hyp {
          height: 20px;
          font-family: PingFang SC;
          font-size: 14px;
          font-weight: normal;
          line-height: 20px;
          letter-spacing: 0em;
          color: #909299;
          cursor: pointer;
        }
      }
    }
    .padding {
      padding: 24px 16px;
      background: #fff;
      border-radius: 10px;
      border: 1px solid #d2e7ff;
      box-sizing: border-box;
    }
  }
}

.chatPhoto {
  width: 40px;
  height: 40px;
  margin-right: 17px;
}
.chatName {
  color: #303133;
  font-family: PingFang SC;
  font-size: 16px;
}
.chatBotMessageDiv {
  height: 284px;
  padding: 15px;
  background: #ffffff;
  border-radius: 10px;
  box-sizing: border-box;
  border: 1px solid #cee1ff;
  box-shadow: 0px 0px 8px 0px rgba(54, 106, 255, 0.05);
  font-family: PingFang SC;
  .message {
    color: #303133;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 14.5px;
  }
  .messageTitle {
    font-size: 16px;
    color: #303133;
    margin-bottom: 14.5px;
  }
  .messageText {
    cursor: pointer;
    display: table;
    box-sizing: border-box;
    border: 1px solid #d7d7d7;
    color: #606266;
    font-size: 14px;
    margin-bottom: 12px;
    padding: 10px;
    border-radius: 6px;
  }
}
.activeColor {
  background: #f3f6ff !important;
  color: #536dfe;
}
</style>
