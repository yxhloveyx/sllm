<template>
  <div class="chat">
    <img class="logo" src="../assets/img/gs-s.png" alt="" />
    <div class="content">
      <div class="leftContent">
        <div class="btnBox">
          <div class="addBtn" @click="newChat">
            <img src="../assets/img/新增.png" alt="" />
            <div>新建对话</div>
          </div>
          <a-popover title="搜索对话">
            <template slot="content">
              <a-input-search placeholder="请输入需要搜索的文字" style="width: 200px" @search="onSearch" />
            </template>
            <div class="searchBtn">
              <img src="../assets/img/ss.png" alt="" />
            </div>
          </a-popover>
        </div>
        <transition-group name="list" tag="div">
          <div class="chatItem" v-for="(item, index) of chatList" :key="index + 1" :class="active === index ? 'active' : ''" @click="changeChat(index)">
            <img class="close" src="../assets/img/close.png" alt="" @click="delChat(index)" />
            <div class="chatTitle">{{ item.length && item[0].length ? item[0][item[0].length - 2].content : "新的对话" }}</div>
            <div class="chatB">
              <div class="num">{{ item.length && item[0].length ? item[0].length : 0 }} 条对话</div>
              <div class="time">{{ item.length && item[0].length ? item[0][item[0].length - 1].timestamp : "" }}</div>
            </div>
          </div>
        </transition-group>
        <img v-if="!chatList.length" class="noData" src="../assets/img/暂无数据.png" alt="" />
      </div>
      <div class="rightContent" id="rightContent">
        <div class="rightTop" ref="scroll">
          <template v-if="!startAsk">
            <div class="h1 first">Hi，我是AI智能对话系统！</div>
            <div class="h3 second">这是一个智能对话界面，通过人工智能技术实现智能对话交流，可为您提供各种问题的智能回答和解决方案。</div>
            <div class="h3 third">你可以获取详细的专业意见：</div>
            <div class="card">
              <img src="../assets/img/note.png" alt="" />
              <div class="rightCard">
                <div class="h2">免费获取入党基本信息</div>
                <div class="h4">全面分析、入党方式、相关文档、入党申请书模板</div>
              </div>
            </div>
            <div class="flexBox">
              <div class="h3">你可以试着问我：</div>
              <div class="inF" @click="changeList">
                <img src="../assets/img/tc.png" alt="" />
                <div class="h3">换一换</div>
              </div>
            </div>
            <div class="cardBox">
              <div class="h2 cardItem" v-for="(item, index) of list" :key="index" @click="sendMsg(item)">{{item}}</div>
            </div>
          </template>
          <chat-box ref="chatBox" :askList="askList" :model="model" @scrollEnd="scrollEnd" v-else></chat-box>
        </div>
        <div class="rightBottom">
          <a-textarea placeholder="你想咨询什么..." :rows="6" :max-length="500" v-model="text" @pressEnter="sendMsg(text)" />
          <a-select default-value="qwen-max" style="width: 160px" :loading="loading" @change="handleChange">
            <a-select-option v-for="(item, index) of modelList" :key="index" :value="item.value">
              {{ item.text }}
            </a-select-option>
          </a-select>
          <div class="fixBox">
            <div>{{text.length}}/500</div>
            <div class="btn" @click="sendMsg(text)">
              <img src="../assets/img/fs.png" alt="" />
            </div>
            <div class="btn" @click="startRecorder">
              <img src="../assets/img/yy.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <audio-recorder ref="audioRecorder"></audio-recorder>
  </div>
</template>

<script>
import ChatBox from "@/components/chatBox.vue";
import audioRecorder from "@/views/audioRecorder.vue";

export default {
  name: "chat",
  components: {
    ChatBox,
    audioRecorder
  },
  data() {
    return {
      list: ["数字党建云是什么，有什么具体功能？","数字党建云对党员产生了什么影响？有什么积极作用，或者带来了什么便携？","数字党建云对党务工作者产生了什么影响？"],
      chooseList: [
        "数字党建云是什么，有什么具体功能？",
        "数字党建云对党员产生了什么影响？有什么积极作用，或者带来了什么便携？",
        "数字党建云对党务工作者产生了什么影响？",
        "开发数字党建云系统需要注意哪些问题？",
        "数字党建云的优势是什么？",
        "数字党建云的应用案例有哪些？",
        "如何选择合适的数字党建云平台？",
        "数字党建云如何保障数据安全？",
        "数字党建云如何提升党员教育效果？",
        "数字党建云如何促进党组织的凝聚力？"
      ],
      text: "",
      loading: false,
      model: "qwen-max",
      modelList: [
        {
          text: "DeepSeek",
          value: "deepseek"
        },
        {
          text: "文心一言",
          value: "ERNIE-4.0-8K"
        },
        {
          text: "通义千问",
          value: "qwen-max"
        },
        {
          text: "月之暗面",
          value: "moonshot-v1-8k"
        },
        {
          text: "字节豆包",
          value: "doubao-pro-128k"
        },
        {
          text: "讯飞星火",
          value: "generalv3.5"
        },
        {
          text: "腾讯混元",
          value: "hunyuan-pro"
        }
      ],
      startAsk: false, // 是否开始对话
      askList: [], // 聊天列表
      active: -1, // 当前选中的对话
      chatList: [], // 对话列表,
      recorderStart: false
    }
  },
  mounted() {
    this.chatList = JSON.parse(localStorage.getItem("chatList")) || [];
    this.observeScrollHeight();
    VANTA.TOPOLOGY({
      el: "#rightContent",
      mouseControls: true,
      touchControls: true,
      gyroControls: true,
      minHeight: 1400.00,
      minWidth: 1200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0xc7d8fe,
      backgroundColor: 0xeaf5fb
    });
    this.$nextTick(() => {
      if (this.$route.query.text) {
        this.sendMsg(this.$route.query.text);
      }
    })
  },
  beforeDestroy() {
    if (this.startAsk && this.$refs.chatBox.newAskList.length) {
      const check = this.searchVal(this.$refs.chatBox.newAskList[0].content);
      if (check) return;
      this.chatList.push([this.$refs.chatBox.newAskList]);
    }
    localStorage.setItem("chatList", JSON.stringify(this.chatList));
  },
  methods: {
    observeScrollHeight() {
      const scrollableDiv = this.$refs.scroll;
      if (!scrollableDiv) return;

      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList' || mutation.type === 'characterData') {
            this.$nextTick(() => {
              this.scrollEnd();
            })
          }
        });
      });

      observer.observe(scrollableDiv, {
        childList: true,
        subtree: true,
        characterData: true
      });

      // 清除观察者
      this.$once('hook:beforeDestroy', () => {
        observer.disconnect();
      });
    },
    newChat() {
      if (!this.startAsk) return;
      const check = this.searchVal(this.$refs.chatBox.newAskList[0].content);
      if (!check) {
        this.chatList.push([this.$refs.chatBox.newAskList]);
      }
      this.startAsk = false;
    },
    onSearch(val) {
      let index = null;
      let searchIndex = null
      for (let i = 0; i < this.chatList.length; i++) {
        index = this.searchIndex(val, this.chatList[i]);
        if (index) {
          searchIndex = i;
          break;
        }
      }
      this.changeChat(searchIndex);
    },
    changeList() {
      const arr = this.generateUniqueRandomNumbers(3, 0, 9);
      this.$set(this.list, 0, this.chooseList[arr[0]]);
      this.$set(this.list, 1, this.chooseList[arr[1]]);
      this.$set(this.list, 2, this.chooseList[arr[2]]);
    },
    generateUniqueRandomNumbers(count, min, max) {
      const numbers = new Set();
      while (numbers.size < count) {
        const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
        numbers.add(randomNumber);
      }
      return Array.from(numbers);
    },
    handleChange(val) {
      if (val === "deepseek") {
        this.$router.replace({
          name: "chatNew"
        });
      } else {
        this.$router.replace({
          name: "chat"
        });
      }
      this.model = val;
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
      }, 2000);
    },
    sendMsg(val) {
      this.startAsk = true;
      this.$nextTick(() => {
        this.$refs.chatBox.pushList(val);
        this.text = "";
      });
    },
    startRecorder() {
      if (!this.recorderStart) {
        this.recorderStart = true;
        this.$refs.audioRecorder.startListening();
      } else {
        this.recorderStart = false;
        this.$refs.audioRecorder.stopListening();
        this.$nextTick(() => {
          this.text = this.$refs.audioRecorder.transcription;
          if (this.text !== "") {
            this.sendMsg(this.text);
          }
        })
      }
    },
    scrollEnd() {
      this.$refs.scroll.scrollTo(0, this.$refs.scroll.scrollHeight);
    },
    delChat(index) {
      this.chatList.splice(index, 1);
    },
    changeChat(index) {
      this.startAsk = false
      this.active = index;
      this.askList = this.chatList[index].length ? this.chatList[index][0] : [];
      this.$nextTick(() => {
        this.startAsk = true;
      });
    },
    searchVal(val) {
      const arr = this.chatList.flat(Infinity);
      let check = false;
      arr.forEach(v => {
        if (v.content.includes(val)) {
          check = true;
        }
      });
      return check;
    },
    searchIndex(val, arr) {
      let check = false;
      for (const index in arr[0]) {
        if (arr[0][index].content.includes(val)) {
          check = true;
          return index;
        }
      }
    }
  }
}
</script>

<style lang="less" scoped>
.chat {
  width: 100%;
  height: 100%;
  background: url("../assets/img/图层27.png") no-repeat center;
  background-size: 100% 100%;
  .logo {
    width: 152px;
    height: 57px;
    position: absolute;
    top: 23px;
    left: 30px;
  }
  .content {
    position: absolute;
    background: #F2F7FD;
    border-radius: 30px;
    border: 1px solid #FFFFFF;
    top: 90px;
    left: 30px;
    right: 30px;
    bottom: 30px;
    display: flex;
    align-items: center;
    .leftContent {
      width: 15%;
      height: 100%;
      border-radius: 30px 0 0 30px;
      position: relative;
      .btnBox {
        display: flex;
        align-items: center;
        margin: 40px 0 30px 20px;
        .addBtn {
          width: 168px;
          height: 40px;
          background: linear-gradient(45deg, #436CF7 0%, #2D3BEC 100%);
          border-radius: 20px;
          font-size: 16px;
          //color: #FFFFFF;
          color: #a6c5f8;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: color 0.4s;
          z-index: 1;
          img {
            display: block;
            width: 15px;
            height: 15px;
            margin-right: 14px;
            opacity: 0.6;
          }
        }
        .addBtn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          background-color: #009dd9;
          transition: width 0.4s ease-in-out;
          z-index: -1;
        }
        .addBtn:hover::before {
          width: 100%;
        }
        .addBtn:hover {
          color: #ffffff;
        }
        .addBtn:hover img {
          opacity: 1;
        }
        .searchBtn {
          width: 39px;
          height: 39px;
          background: #F2F7FD;
          border-radius: 50%;
          border: 1px solid #D0D2D9;
          margin-left: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          img {
            display: block;
            width: 15px;
            height: 15px;
          }
        }
      }
      .list-enter-active,
      .list-leave-active {
        transition: all 0.5s ease;
      }

      .list-enter-from,
      .list-leave-to {
        opacity: 0;
        transform: translateY(30px);
      }

      .list-move {
        transition: transform 0.5s ease;
      }
      .chatItem {
        min-height: 70px;
        padding: 10px;
        background: white;
        margin: 0 32px 25px 20px;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        cursor: pointer;
        position: relative;
        transition: all 0.5s ease;
        .close {
          position: absolute;
          display: block;
          right: 1px;
          top: 1px;
          width: 15px;
          height: 15px;
        }
        .chatTitle {
          width: 90%;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-size: 14px;
          font-weight: bold;
          color: #000000;
        }
        .chatB {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #808080;
          .num {}
          .time {}
        }
      }
      .chatItem:hover {
        background: #dfdfdf;
      }
      .active {
        background: #dfdfdf;
      }
      .noData {
        width: 166px;
        height: 154px;
        display: block;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
      }
    }
    .rightContent {
      width: 85%;
      height: 100%;
      border-radius: 0 30px 30px 0;
      background: linear-gradient(-45deg, #F3F8FB 0%, #EAF5FB 100%);
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      .rightTop {
        max-height: 61%;
        overflow-y: scroll;
        background: #FFFFFF;
        border-radius: 20px;
        padding: 26px 40px;
        scroll-behavior: smooth;
        ::v-deep .h1 {
          font-size: 24px;
          color: #080809;
          font-weight: bold;
        }
        ::v-deep .h2 {
          font-size: 18px;
          color: #080809;
          font-weight: bold;
        }
        ::v-deep .h3 {
          font-size: 16px;
          color: #333333;
        }
        ::v-deep .h4 {
          font-size: 14px;
          color: #666666;
        }
        .first {
          margin-bottom: 22px;
        }
        .second {
          width: 658px;
          line-height: 18px;
          margin-bottom: 32px;
        }
        .third {
          margin-bottom: 12px;
        }
        .card {
          width: 508px;
          background: #F2F7FF;
          border-radius: 10px;
          padding: 16px;
          display: flex;
          align-items: center;
          margin-bottom: 40px;
          img {
            display: block;
            width: 52px;
            height: 45px;
            margin-right: 16px;
          }
          .rightCard {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
        }
        .flexBox {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 15px;
          .inF {
            cursor: pointer;
            display: flex;
            align-items: center;
            img {
              display: block;
              width: 16px;
              height: 14px;
              margin-right: 7px;
            }
          }
        }
        .cardBox {
          display: flex;
          align-items: center;
          justify-content: space-between;
          .cardItem {
            cursor: pointer;
            width: 32%;
            min-height: 90px;
            background: #F2F7FF;
            border-radius: 10px;
            line-height: 30px;
            padding: 15px 20px;
          }
        }
      }
      .rightBottom {
        height: 23%;
        background: #FFFFFF;
        border-radius: 20px;
        position: relative;
        ::v-deep .ant-input {
          border: none;
          outline: none;
          border-radius: 20px;
          margin: 20px;
          width: 85%;
          font-size: 15px;
        }
        ::v-deep .ant-select {
          position: absolute;
          right: 20px;
          top: 20px;
        }
        .fixBox {
          position: absolute;
          right: 20px;
          bottom: 20px;
          display: flex;
          align-items: center;
          font-size: 16px;
          color: #666666;
          .btn {
            cursor: pointer;
            margin-left: 12px;
            width: 60px;
            height: 38px;
            background: linear-gradient(45deg, #436DF7 0%, #2E3DEE 100%);
            border-radius: 19px;
            display: flex;
            align-items: center;
            justify-content: center;
            img {
              display: block;
              width: 18px;
              //height: 16px;
            }
          }
        }
      }
    }
  }
}
</style>
