<template>
  <div class="index">
    <logo-box></logo-box>
    <div class="middleContent">
      <div class="top">
        <div class="textEffect">
          <text-effect></text-effect>
        </div>
<!--        <img src="../assets/img/组15.png" alt="" />-->
<!--        <div>Hi,{{noon}}好！我是您的专属AI生成伙伴</div>-->
        <text-effect-line></text-effect-line>
      </div>
      <div class="middle">
        <a-input @pressEnter="toChat" v-model="count" placeholder="请问您想用AI做什么呢？" :maxLength="100" />
        <div class="rBox">
          <div>{{count.length}}/100</div>
          <img @click="toChat" src="../assets/img/bR.png" alt="" />
        </div>
      </div>
      <div class="bottom">
        <div class="bItem" v-for="(item, index) of list" :key="index" @click="toPage(item.name)">
          <div class="title">{{item.title}}</div>
          <div class="desc">{{item.desc}}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LogoBox from "@/components/logoBox.vue";
import TextEffect from "@/components/textEffect.vue";
import TextEffectLine from "@/components/textEffectLine.vue";

export default {
  components: {TextEffectLine, TextEffect, LogoBox},
  data() {
    return {
      noon: "",
      count: "",
      list: [
        {
          title: "我要聊天",
          desc: "根据用户的提问，AI聊天机器人能够快速检索相关信息或利用知识库，给出准确、有用的答案。",
          name: "chatNew"
        },
        {
          title: "我要绘图",
          desc: "AI绘图工具允许用户通过结合多种图像，并调整不同参数(如风格、颜色等)来生成新的艺术作品。",
          name: "draw"
        },
        {
          title: "我要做视频",
          desc: "利用人工智能技术，通过算法和数据驱动的方式，自动生成或辅助生成视频内容的过程。",
          name: "video"
        },
        {
          title: "我要做音乐",
          desc: "包括一键编曲、音色选择和智能绘画。‌这些工具通过人工智能技术，使用户能够轻松创作音乐和绘画作品。",
          name: "radio"
        }
      ]
    };
  },
  mounted() {},
  methods: {
    toPage(name) {
      this.$router.push({name});
    },
    toChat() {
      if (!this.count) return
      this.$router.push({
        path: '/chat',
        query: {
          text: this.count
        }
      })
    }
  }
};
</script>

<style lang="less" scoped>
.index {
  height: 100%;
  width: 100%;
  background: url("../assets/img/图层26.png") no-repeat center;
  background-size: 100% 100%;
  .middleContent {
    position: absolute;
    top: 178px;
    left: 0;
    right: 0;
    margin: auto;
    .top {
      width: fit-content;
      margin: auto;
      display: flex;
      align-items: center;
      font-weight: bold;
      font-size: 46px;
      color: #161E23;
      .textEffect {
        position: relative;
      }
      img {
        width: 90px;
        height: 87px;
      }
    }
    .middle {
      margin: 66px auto 0;
      width: 1106px;
      height: 76px;
      background: #FFFFFF;
      box-shadow: 0 0 5px 0 rgba(0,0,0,0.1);
      border-radius: 10px;
      border: 3px solid #3E9FF9;
      position: relative;
      display: flex;
      align-items: center;
      ::v-deep input {
        border: none!important;
        width: 80%;
        height: 65px;
        font-size: 16px;
        margin-left: 3px;
      }
      .rBox {
        display: flex;
        align-items: center;
        position: absolute;
        right: 32px;
        top: 0;
        bottom: 0;
        font-size: 18px;
        color: #999999;
        img {
          width: 37px;
          height: 31px;
          display: block;
          margin-left: 10px;
          cursor: pointer;
        }
      }
    }
    .bottom {
      width: 1327px;
      margin: 100px auto 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .bItem {
        width: 292px;
        height: 342px;
        position: relative;
        cursor: pointer;
        .title {
          font-size: 22px;
          color: #000000;
          margin-top: 190px;
          text-align: center;
          font-weight: bold;
        }
        .desc {
          margin: 17px auto 0;
          font-size: 14px;
          color: #1A1A1A;
          width: 242px;
          line-height: 24px;
        }
      }
      .bItem:hover {
        border-radius: 16px;
        box-shadow: 0 0 5px 0 rgba(0,0,0,0.5);
      }
      .bItem:nth-child(1) {
        background: url("../assets/img/组26.png") no-repeat center;
        background-size: 100% 100%;
      }
      .bItem:nth-child(2) {
        background: url("../assets/img/组27.png") no-repeat center;
        background-size: 100% 100%;
      }
      .bItem:nth-child(3) {
        background: url("../assets/img/组28.png") no-repeat center;
        background-size: 100% 100%;
      }
      .bItem:nth-child(4) {
        background: url("../assets/img/组29.png") no-repeat center;
        background-size: 100% 100%;
      }
    }
  }
}
</style>
