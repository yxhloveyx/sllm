<template>
  <div class="radio">
    <img class="logo" src="../assets/img/gs-s.png" alt="" />
    <div class="content">
      <div class="top">
        <img src="../assets/img/组34.png" alt="" />
        <div class="text">AI音乐生成</div>
      </div>
      <img class="titleImg" src="../assets/img/t.png" alt="" />
      <div class="middle">
        <div class="out">
          <div class="inner">
            <div class="innerItem">
              <div class="titleBox">
                <div class="blue"></div>
                <div class="text">音乐类型</div>
              </div>
              <div class="modelBox">
                <div class="modelItem" :class="model === '纯音乐' ? 'active' : ''" @click="model = '纯音乐'">纯音乐</div>
                <div class="modelItem" :class="model === '歌曲' ? 'active' : ''" @click="model = '歌曲'">歌曲</div>
              </div>
              <div class="titleBox">
                <div class="blue"></div>
                <div class="text">歌曲描述</div>
              </div>
              <div class="textInput">
                <a-textarea placeholder="请输入您想要生成的音乐内容" :rows="5" :max-length="500" v-model="prompt" />
              </div>
            </div>
            <div class="innerItem">
              <div class="titleBox">
                <div class="blue"></div>
                <div class="text">歌曲时长</div>
                <a-tooltip>
                  <template slot="title">
                    提示：生成音乐的长度，默认30秒，范围1-45秒
                  </template>
                  <img src="../assets/img/help.png" alt="">
                </a-tooltip>
              </div>
              <a-input-number v-model="seconds_total" :min="1" :max="45" style="width: 100%" />
              <div class="titleBox">
                <div class="blue"></div>
                <div class="text">风格描述</div>
              </div>
              <div class="textInput">
                <a-textarea placeholder="请描述这首音乐的风格" :rows="5" :max-length="500" />
              </div>
            </div>
          </div>
        </div>
        <div class="btn" @click="startMusic">
          <img src="../assets/img/四角星.png" alt="" />
          立即生成
        </div>
      </div>
      <div class="bottom">
        <img class="gp" src="../assets/img/gp.png" alt="" />
        <a-popover placement="rightBottom" arrow-point-at-center>
          <template slot="content">
            <div class="btnItem" @click="download">
              <img class="icon" src="../assets/img/download.png" alt="" />
              <div class="iconText">下载</div>
            </div>
          </template>
          <audio ref="audioPlayer" controls v-if="show">
            <source :src="audioUrl" type="audio/mpeg">
            <source :src="audioUrl" type="audio/ogg">
            您的浏览器不支持 audio 元素。
          </audio>
        </a-popover>
        <div class="cover" v-if="loading">
          <dot-flow></dot-flow>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DotFlow from "@/components/dotFlow.vue";
import {postDeepL, postRadio} from "@/api";

export default {
  name: "radio",
  components: {DotFlow},
  data() {
    return {
      model: "纯音乐",
      prompt: "",
      seconds_total: 30,
      audioUrl: "",
      loading: false,
      show: true
    }
  },
  mounted() {
  },
  methods: {
    download() {
      if (!this.audioUrl) {
        this.$message.warn("请先生成音乐后再下载！")
        return
      }
      const link = document.createElement('a');
      link.href = this.audioUrl;
      link.download = 'ai-audio-file.mp3'; // 下载后的文件名
      link.click();
    },
    startMusic() {
      if (this.loading) {
        this.$message.warn("请等待上一个音乐生成完成！");
        return
      }
      if (!this.prompt) {
        this.$message.warn("请输入您想要生成的音乐内容！");
        return
      }
      if (!this.seconds_total) {
        this.$message.warn("请输入音乐时长！");
        return
      }
      const data = {
        "text":[this.prompt],
        "source_lang":"ZH",
        "target_lang":"EN"
      };
      this.loading = true;
      postDeepL(data).then(res => {
        if (res.data.translations) {
          const data1 = {
            prompt: res.data.translations[0].text,
            seconds_total: this.seconds_total
          };
          postRadio(data1).then(res => {
            if (res.data.audio_file) {
              this.audioUrl = res.data.audio_file.url;
              this.loading = false;
              this.show = false;
              this.$nextTick(() => {
                this.show = true;
                setTimeout(() => {
                  this.$refs.audioPlayer.play();
                }, 0);
              })
            }
          }).catch(() => {
            this.$message.error("出了点小问题，请重试！");
            this.loading = false;
          })
        }
      }).catch(() => {
        this.$message.error("出了点小问题，请重试！");
        this.loading = false;
      })
    }
  }
}
</script>

<style lang="less" scoped>
.radio {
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
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: absolute;
    left: 0;
    right: 0;
    top: 78px;
    margin: auto;
    .top {
      display: flex;
      align-items: center;
      img {
        width: 70px;
        height: 70px;
        display: block;
        margin-right: 5px;
      }
      .text {
        font-weight: bold;
        font-size: 36px;
        color: #161E23;
      }
    }
    .titleImg {
      margin-top: 20px;
    }
    .middle {
      margin-top: 40px;
      width: 1200px;
      height: 450px;
      padding: 25px;
      background: rgba(255,255,255,0.8);
      box-shadow: 0 1px 18px 2px rgba(49,121,209,0.05);
      border-radius: 20px;
      border: 2px solid #FFFFFF;
      .out {
        width: 100%;
        height: 318px;
        background: linear-gradient(45deg, #58DCD4, #1B68E8, #6B46F7);
        border-radius: 30px;
        position: relative;
        overflow: hidden;
        .inner {
          position: absolute;
          left: 4px;
          right: 4px;
          top: 4px;
          bottom: 4px;
          margin: auto;
          border-radius: 26px;
          background: #FFFFFF;
          padding: 32px;
          display: flex;
          justify-content: space-between;
          .innerItem {
            width: 520px;
            .titleBox {
              display: flex;
              align-items: center;
              margin-bottom: 15px;
              .blue {
                width: 3px;
                height: 14px;
                background: #3969E7;
                border-radius: 2px;
                margin-right: 5px;
              }
              .text {
                position: relative;
                top: -1px;
                font-size: 14px;
                font-weight: bold;
                color: #000000;
              }
              ::v-deep img {
                height: 14px;
                display: block;
                margin-left: 8px;
              }
            }
            .modelBox {
              display: flex;
              align-items: center;
              margin-bottom: 30px;
              .modelItem {
                cursor: pointer;
                width: 168px;
                height: 38px;
                line-height: 38px;
                text-align: center;
                background: #FFFFFF;
                border-radius: 5px;
                border: 1px solid #E3E3E3;
                font-size: 14px;
                color: #333333;
                margin-right: 20px;
              }
              .active {
                border: 1px solid #3969E7;
              }
            }
            .textInput {
              height: 120px;
              background: #FFFFFF;
              ::v-deep textarea {
                resize: none;
                border-radius: 5px;
                outline: none;
              }
            }
            ::v-deep .ant-input-number {
              height: 38px;
              margin-bottom: 30px;
            }
          }
        }
      }
      .btn {
        margin: 30px auto 0;
        width: 200px;
        height: 50px;
        background: linear-gradient(45deg, #3894E3 0%, #9565F5 100%);
        border-radius: 25px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 24px;
        color: #FFFFFF;
        cursor: pointer;
        img {
          position: relative;
          top: 2px;
          display: block;
          margin-right: 8px;
          animation: complex-blink 2s ease-in-out infinite;
        }
        @keyframes complex-blink {
          0% { opacity: 1; }
          25% { opacity: 0.5; }
          50% { opacity: 0; }
          75% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      }
    }
    .bottom {
      margin-top: 40px;
      width: 1200px;
      height: 160px;
      background: rgba(255,255,255,0.8);
      box-shadow: 0 1px 18px 2px rgba(49,121,209,0.05);
      border-radius: 20px;
      border: 2px solid #FFFFFF;
      position: relative;
      .cover {
        border-radius: 20px;
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
      }
      .gp {
        position: absolute;
        top: 32px;
        left: 44px;
        width: 136px;
      }
      audio {
        height: 80px;
        width: 900px;
        border: none;
        border-radius: 15px;
        background: transparent;
        padding: 20px;
        box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.1);
        position: absolute;
        left: 100px;
        right: 0;
        bottom: 0;
        top: 0;
        margin: auto;
      }
      audio::-webkit-media-controls-panel {
        background-color: #f9f9f9;
      }
      audio::-webkit-media-controls-play-button {
        color: #000;
        border-radius: 50%;
        padding: 5px;
      }
      audio::-webkit-media-controls-timeline {
        background: #fff;
      }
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
</style>
