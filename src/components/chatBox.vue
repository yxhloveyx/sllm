<template>
  <div class="chatBox">
    <div class="chatItem" v-for="(item, index) of newAskList" :key="index" :style="item.role === 'user' ? {'align-items': 'flex-end'} : ''">
      <img class="headImg" src="../assets/img/user.png" alt="" v-if="item.role === 'user'" />
      <img class="headImg" src="../assets/img/ai.png" alt="" v-else />
      <div class="timeBox" v-if="item.content === '' && item.role === 'ai'">加载中...</div>
      <div class="chatContent">
        <a-popover :placement="item.role === 'user' ? 'leftBottom' : 'rightBottom'" arrow-point-at-center>
          <template slot="content">
            <div class="btnItem" @click="retry(index)">
              <img class="icon" src="../assets/img/retry.png" alt="" />
              <div class="iconText">重试</div>
            </div>
            <div class="btnItem" @click="copy(index)">
              <img class="icon" src="../assets/img/copy.png" alt="" />
              <div class="iconText">复制</div>
            </div>
            <div class="btnItem" @click="del(index)">
              <img class="icon" src="../assets/img/delete.png" alt="" />
              <div class="iconText">删除</div>
            </div>
          </template>
          <div class="contentBox" v-html="item.content"></div>
<!--          <div class="contentBox">{{item.content}}</div>-->
        </a-popover>
        <div class="loadingBox" v-if="item.content === '' && item.role === 'ai'"><follow-leader></follow-leader></div>
      </div>
      <div class="timeBox">{{ item.timestamp }}</div>
    </div>
  </div>
</template>

<script>
import {formatTimestamp} from "@/utils/parseTime";
import FollowLeader from "@/components/followLeader.vue";
import {postChat} from "@/api";

export default {
  name: "chatBox",
  components: {FollowLeader},
  props: {
    askList: {
      type: Array,
      default: () => []
    },
    model: {
      type: String,
      default: "ERNIE-4.0-8K" // 默认是文心一言
    }
  },
  data() {
    return {
      newAskList: [],
      intervalId: null
    }
  },
  mounted() {
    if (this.askList.length) {
      this.newAskList = this.askList;
    } else {
      setTimeout(() => {
        if (!this.newAskList.length) {
          this.newAskList.push({
            content: "有什么可以帮你的吗？",
            role: "ai",
            timestamp: formatTimestamp()
          });
        }
      }, 1000);
    }
    this.$nextTick(() => {
      this.$hljs.initHighlightingOnLoad();
    })
  },
  methods: {
    async pushList(val) {
      if (!val) {
        this.$message.warning('请输入您想咨询的内容！');
      } else {
        if (this.intervalId) {
          this.clearInterval();
          this.$hljs.initHighlightingOnLoad();
          this.newAskList[this.newAskList.length - 1].timestamp = formatTimestamp();
        }
        this.newAskList.push({
          content: val,
          role: "user",
          timestamp: formatTimestamp()
        });
        this.newAskList.push({
          content: "",
          role: "ai",
          timestamp: ""
        });
        this.$nextTick(() => {
          this.$emit('scrollEnd', '');
        });
        if (this.model === "deepseek") {
          try {
            const response = await fetch('http://lyai.cdlhyj.com/api/module/aliyun/ds-r1', {
              method: 'POST', // 确保使用 POST 或其他支持 body 的方法
              headers: {
                'Content-Type': 'application/json', // 设置请求头以表明发送的是 JSON 数据
                // Authorization: `Bearer ${this.$store.state.session.accessToken}`, // 如果需要认证，可以添加此行
              },
              body: JSON.stringify({
                content: val,
                contextId: "",
                historyId: "",
                openContext: false,
                stream: true,
                userId: "111"
              }),
            });

            if (!response.ok) {
              throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder('utf-8');
            let done = false;
            let result = '';

            while (!done) {
              const { value, done: doneReading } = await reader.read();
              done = doneReading;
              const chunk = decoder.decode(value, { stream: !done });
              result += chunk; // 将每个数据块追加到结果中
              this.newAskList[this.newAskList.length - 1].content += chunk;
            }
            // 处理最终结果
            this.$hljs.initHighlightingOnLoad();
            this.newAskList[this.newAskList.length - 1].timestamp = formatTimestamp();
          } catch (error) {
            console.error('流式读取文件失败', error);
          }
        } else {
          const data = {
            "model": this.model,
            "messages": [
              {
                "role": "user",
                "content": val
              }
            ]
          };
          postChat(data).then(res => {
            if (res.data.error_code) {
              this.displayText("AI开了一下小差，请重试一次！");
            }
            // 使用正则表达式匹配代码块
            const codeBlockRegex = /```(\w*)\n([\s\S]*?)\n```/g;
            if (res.data.result) {
              res.data.result = res.data.result.replace(codeBlockRegex, (match, language, code) => {
                return `<pre><code class="hljs ${language}">${code.trim()}</code></pre>`;
              });
              this.displayText(res.data.result);
              return
            }
            if (res.data.choices && res.data.choices.length) {
              if (res.data.choices[0].message.content) {
                res.data.choices[0].message.content = res.data.choices[0].message.content.replace(codeBlockRegex, (match, language, code) => {
                  return `<pre><code class="hljs ${language}">${code.trim()}</code></pre>`;
                });
                this.displayText(res.data.choices[0].message.content);
                return;
              }
            }
            if (res.data.Response.Choices && res.data.Response.Choices.length) {
              if (res.data.Response.Choices[0].Message.Content) {
                res.data.Response.Choices[0].Message.Content = res.data.Response.Choices[0].Message.Content.replace(codeBlockRegex, (match, language, code) => {
                  return `<pre><code class="hljs ${language}">${code.trim()}</code></pre>`;
                });
                this.displayText(res.data.Response.Choices[0].Message.Content);
              }
            }
          }).catch(() => {
            this.newAskList[this.newAskList.length - 1].content = '当日调用量已达上限，请明日再试！';
          })
        }
      }
    },
    displayText(text) {
      this.clearInterval();
      this.newAskList[this.newAskList.length - 1].content = '';
      let index = 0;
      this.intervalId = setInterval(() => {
        if (index < text.length) {
          this.newAskList[this.newAskList.length - 1].content += text[index];
          index++;
          this.$hljs.initHighlightingOnLoad();
        } else {
          this.clearInterval();
          this.$hljs.initHighlightingOnLoad();
          this.newAskList[this.newAskList.length - 1].timestamp = formatTimestamp();
        }
      }, 25); // 调整延迟时间以适应你的需求
    },
    clearInterval() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    },
    retry(index) {
      const role = this.newAskList[index].role;
      if (role === "user") {
        this.pushList(this.newAskList[index].content);
      } else {
        this.pushList(this.newAskList[index - 1].content);
      }
    },
    async copy(index) {
      try {
        await navigator.clipboard.writeText(this.newAskList[index].content);
        this.$message.success('内容已复制到剪贴板！');
      } catch (err) {
        this.$message.error('复制失败，请尝试手动复制！');
      }
    },
    del(index) {
      this.newAskList.splice(index, 1);
    }
  }
}
</script>

<style lang="less" scoped>
.chatBox {
  height: fit-content;
  .chatItem {
    display: flex;
    flex-direction: column;
    margin-bottom: 30px;
    .headImg {
      display: block;
      width: 30px;
      height: 30px;
      margin-bottom: 5px;
    }
    .chatContent {
      width: fit-content;
      max-width: 70%;
      padding: 12px;
      background: #F2F7FF;
      border-radius: 10px;
      font-size: 16px;
      color: #000000;
      line-height: 26px;
      white-space: pre-wrap;
      .contentBox {}
      .loadingBox {
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .timeBox {
      margin-top: 3px;
      font-size: 12px;
      color: black;
      opacity: 0.2;
    }
  }
}
.btnItem {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  width: fit-content;
  transition: all 1s;
  margin-bottom: 6px;
  height: 40px;
  .icon {
    display: block;
    width: 30px;
    height: 30px;
  }
  .icon:hover + .iconText{
    opacity: 1;
    width: 35px!important;
    margin-left: 8px;
  }
  .iconText {
    white-space: nowrap;
    width: 0;
    opacity: 0;
    color: #1a1b26;
    transition: all 1s;
  }
}
.btnItem:last-child {
  margin-bottom: 0;
}
::v-deep pre code {
  border-radius: 10px;
  font-family: 'Courier New', Courier, monospace;
  padding: 10px;
  display: block;
  white-space: pre-wrap; /* 保留空白符序列，但是正常地进行换行 */
}
</style>
