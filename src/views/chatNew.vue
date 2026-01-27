<template>
  <div class="chat">
    <div class="content">
      <div class="leftContent">
        <img class="logo" src="../assets/img/组442.png" alt="" />
        <div class="btnBox">
          <div class="addBtn" @click="newChat">
            <img src="../assets/img/历史对话.png" alt="" />
            <div>新建对话</div>
          </div>
<!--          <a-popover title="搜索对话">-->
<!--            <template slot="content">-->
<!--              <a-input-search placeholder="请输入需要搜索的文字" style="width: 200px" @search="onSearch" />-->
<!--            </template>-->
<!--            <div class="searchBtn">-->
<!--              <img src="../assets/img/ss.png" alt="" />-->
<!--            </div>-->
<!--          </a-popover>-->
        </div>
        <div class="hisBtn">
          <img src="../assets/img/his.png" alt="">
          <div>历史对话</div>
        </div>
        <transition-group name="list" tag="div" style="overflow: scroll;height: 80%;overflow-x: hidden;">
          <div class="chatItem" v-for="(item, index) of chatList" :key="index + 1" :class="active === index ? 'active' : ''" @click="changeChat(index)">
            <img class="close" src="../assets/img/close.png" alt="" @click="delChat(index)" />
            <div class="chatTitle">{{ chatTitle(item) }}</div>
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
          <img v-if="!startAsk" class="bigImg" src="../assets/img/r.png" alt="">
          <template v-if="!startAsk">
            <div class="h1 first">Hi，我是党建智能体！</div>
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
<!--          <a-select default-value="deepseek" style="width: 160px" :loading="loading" @change="handleChange">-->
<!--            <a-select-option v-for="(item, index) of modelList" :key="index" :value="item.value">-->
<!--              {{ item.text }}-->
<!--            </a-select-option>-->
<!--          </a-select>-->
          <div class="fixBox">
            <div>{{text.length}}/500</div>
            <div class="btn" @click="sendMsg(text)">
              <img src="../assets/img/fs.png" alt="" />
            </div>
            <div class="btn" :style="recorderStart ? { 'background': '#4ce45c' } : {}" @click="startRecorder">
              <img v-if="!recorderStart" src="../assets/img/yy.png" alt="" />
              <div v-else class="voice-wave">
                <span></span>
                <span></span>
                <span></span>
              </div>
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
      model: "deepseek",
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
    // VANTA.TOPOLOGY({
    //   el: "#rightContent",
    //   mouseControls: true,
    //   touchControls: true,
    //   gyroControls: true,
    //   minHeight: 1400.00,
    //   minWidth: 1200.00,
    //   scale: 1.00,
    //   scaleMobile: 1.00,
    //   color: 0xc7d8fe,
    //   backgroundColor: 0xeaf5fb
    // });
    this.$nextTick(() => {
      if (this.$route.query.text) {
        this.sendMsg(this.$route.query.text);
      }
    })
    let self = this;
    window.onSpeechResult = function(result) {
      self.text = result;
      self.sendMsg(result); // 可选：自动发送语音内容
    };
  },
  beforeDestroy() {
    if (this.startAsk && this.$refs.chatBox.newAskList.length) {
      const check = this.searchVal(this.$refs.chatBox.newAskList[0].content);
      if (check) return;
      this.chatList.push([this.$refs.chatBox.newAskList]);
    }
    localStorage.setItem("chatList", JSON.stringify(this.chatList));
  },
  computed: {
    chatTitle() {
      return function(item) {
        if (item.length && item[0].length) {
          let content = item[0][item[0].length - 2].content;
          // 去除 HTML 标签
          const div = document.createElement('div');
          div.innerHTML = content;
          return div.textContent || div.innerText || '';
        }
        return '新的对话';
      };
    }
  },
  methods: {
    observeScrollHeight() {
      const scrollableDiv = this.$refs.scroll;
      if (!scrollableDiv) return;

      // 1. 添加滚动锁定标志位
      // let isScrolling = false;

      const observer = new MutationObserver((mutations) => {
        // 2. 添加防抖机制
        clearTimeout(this.scrollTimer);
        this.scrollTimer = setTimeout(() => {
          // 3. 检查滚动锁定状态
          // console.log(isScrolling, '锁定状态');
          // if (!isScrolling) {
          // }
          this.$nextTick(() => {
            // 4. 增加滚动位置判断
            const shouldScroll = this.shouldScrollToBottom(scrollableDiv);
            if (shouldScroll) {
              // isScrolling = true;
              this.scrollEnd(scrollableDiv);
            }
          });
        }, 100); // 防抖时间根据实际调整
      });

      observer.observe(scrollableDiv, {
        childList: true,
        subtree: true,
        characterData: true
      });

      // 5. 添加滚动结束监听器释放锁定
      // scrollableDiv.addEventListener('scrollend', () => {
      //   isScrolling = false;
      // });

      this.$once('hook:beforeDestroy', () => {
        observer.disconnect();
        scrollableDiv.removeEventListener('scrollend', () => {});
        clearTimeout(this.scrollTimer);
      });
      },
    shouldScrollToBottom(container) {
      // 阈值设为50px（可根据实际情况调整）
      const threshold = 20;
      const distanceToBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
      return distanceToBottom >= threshold;
    },
    newChat() {
      if (!this.startAsk) return;
      // const check = this.searchVal(this.$refs.chatBox.newAskList[0].content);
      // if (!check) {
      //   this.chatList.push([this.$refs.chatBox.newAskList]);
      // }
      // this.chatList.push([this.$refs.chatBox.newAskList]);
      this.text = "";
      this.askList = [];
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
        // this.text = "";
        setTimeout(() => {
          if (this.startAsk && this.$refs.chatBox.newAskList.length <= 2) {
            this.chatList.push([this.$refs.chatBox.newAskList]);
          }
        }, 1000);
      });
    },
    startRecorder() {
      if (!this.recorderStart) {
        this.recorderStart = true;
        // this.$dsBridge.call("AndroidInterface", {}, result => {
        //   alert(result);
        // });
        const key = 'recordingMessage';
        this.$message.loading({
          content: '语音识别中~~',
          duration: 0,
          key
        });
        window.AndroidInterface.startSpeechRecognition();
        // this.$refs.audioRecorder.startListening();
      } else {
        this.recorderStart = false;
        // this.$refs.audioRecorder.stopListening();
        // this.$dsBridge.call("AndroidInterface", {}, result => {
        //   alert(result);
        // });
        this.$message.destroy('recordingMessage');
        this.$message.info('语音识别已结束！');
        window.AndroidInterface.stopSpeechRecognition();
        // this.$nextTick(() => {
        //   this.text = this.$refs.audioRecorder.transcription;
        //   if (this.text !== "") {
        //     this.sendMsg(this.text);
        //   }
        // })
      }
    },
    scrollEnd() {
      this.$refs.scroll.scrollTo({
        top: this.$refs.scroll.scrollHeight,
        behavior: 'smooth'
      });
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
  background: url("../assets/img/图层888.png") no-repeat center;
  background-size: 100% 100%;
  .content {
    position: absolute;
    border-radius: 30px;
    border: 1px solid #dd5254;
    top: 30px;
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
      background: #b41f23;
      .logo {
        width: 157px;
        height: 45px;
        position: absolute;
        top: 22px;
        left: 55px;
      }
      .hisBtn {
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 44px 8px 10px auto;
        font-size: 17px;
        font-weight: bold;
        color: rgb(251, 229, 206);
        img {
          width: 20px;
          display: block;
          margin-right: 10px;
        }
      }
      .btnBox {
        display: flex;
        align-items: center;
        margin: 94px 0 30px 20px;
        .addBtn {
          width: 87%;
          height: 40px;
          background: #ffd186;
          border-radius: 20px;
          font-size: 19px;
          //color: #FFFFFF;
          color: #b41f23;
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
          }
        }
        //.addBtn::before {
        //  content: '';
        //  position: absolute;
        //  top: 0;
        //  left: 0;
        //  width: 0;
        //  height: 100%;
        //  background-color: #009dd9;
        //  transition: width 0.4s ease-in-out;
        //  z-index: -1;
        //}
        //.addBtn:hover::before {
        //  width: 100%;
        //}
        //.addBtn:hover {
        //  color: #ffffff;
        //}
        //.addBtn:hover img {
        //  opacity: 1;
        //}
        .searchBtn {
          width: 39px;
          height: 39px;
          background: #ffd186;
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
      background: transparent;
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      overflow: hidden;
      .rightTop {
        height: 60%;
        max-height: 60%;
        overflow-y: scroll;
        background: #fbe5ce;
        border-radius: 20px;
        padding: 26px 40px;
        scroll-behavior: smooth;
        position: relative;
        will-change: transform;
        backface-visibility: hidden;
        .bigImg {
          position: absolute;
          top: 38px;
          right: 50px;
          width: 105px;
          height: 93px;
          display: block;
        }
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
          white-space: nowrap;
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
        height: 28%;
        background: #fbe5ce;
        border-radius: 20px;
        position: relative;
        ::v-deep .ant-input {
          border: none;
          outline: none;
          border-radius: 20px;
          margin: 20px;
          width: 75%;
          font-size: 15px;
          background: transparent;
          color: #666666;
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
            background: #dc353b;
            border-radius: 19px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            img {
              display: block;
              width: 18px;
              //height: 16px;
            }
            .voice-wave {
              display: flex;
              align-items: center;
              justify-content: center;
              height: 100%;
              position: relative;
              width: 24px;
              height: 24px;

              span {
                display: inline-block;
                width: 6px;
                height: 6px;
                margin: 0 2px;
                background-color: #fff;
                border-radius: 50%;
                animation: wave 1.4s infinite ease-in-out both;

                &:nth-child(1) {
                  animation-delay: -0.32s;
                }

                &:nth-child(2) {
                  animation-delay: -0.16s;
                }
              }
            }

            @keyframes wave {
              0%, 80%, 100% {
                transform: scale(1);
                opacity: 0.6;
              }
              40% {
                transform: scale(2);
                opacity: 1;
              }
            }
          }
        }
      }
    }
  }
}
</style>
