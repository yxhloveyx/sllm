<template>
  <div class="login">
    <img class="titleImg" src="../assets/img/组23.png" alt="" />
    <div class="middle" @click="move">
<!--      <div class="text"></div>-->
      <h1 class="ml9">
        <span class="text-wrapper">
          <span class="letters">六合远教AI教育解决方案</span>
        </span>
      </h1>
      <img src="../assets/img/point.png" alt="" />
    </div>
    <waterfall></waterfall>
  </div>
</template>

<script>
import waterfall from "@/components/waterfall.vue";
export default {
  components: { waterfall },
  data() {
    return {
    };
  },
  mounted() {
    var textWrapper = document.querySelector('.ml9 .letters');
    textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

    anime.timeline({loop: true})
      .add({
        targets: '.middle .ml9 .letter',
        scale: [0, 1],
        duration: 1500,
        elasticity: 600,
        delay: (el, i) => 45 * (i+1)
      }).add({
      targets: '.ml9',
      opacity: 0,
      duration: 1000,
      easing: "easeOutExpo",
      delay: 1000
    });
  },
  methods: {
    move() {
      this.$router.push("/index");
    }
  }
};
</script>

<style lang="less" scoped>
.login {
  height: 100%;
  width: 100%;
  background: url("../assets/img/组22拷贝.png") no-repeat center;
  background-size: 100% 100%;
  .titleImg {
    width: 1153px;
    height: 218px;
    position: absolute;
    top: 110px;
    left: 0;
    right: 0;
    margin: auto;
    clip-path: inset(0 100% 0 0); /* 初始状态：只显示左边的0% */
    animation: revealFromLeft 4s forwards; /* 动画名称、持续时间、填充模式 */
    animation-delay: 1s;
  }
  @keyframes revealFromLeft {
    from {
      clip-path: inset(0 100% 0 0); /* 从左边0%开始 */
    }
    to {
      clip-path: inset(0 0 0 0); /* 显示全部 */
    }
  }
  .middle {
    width: 602px;
    height: 101px;
    line-height: 81px;
    text-align: center;
    background: url("../assets/img/组24.png") no-repeat center;
    background-size: 100% 100%;
    font-weight: 500;
    font-size: 46px;
    color: #1773FF;
    position: absolute;
    top: 384px;
    left: 0;
    right: 0;
    margin: auto;
    cursor: pointer;
    .ml9 {
      position: relative;
      font-size: 44px;
      .text-wrapper {
        position: relative;
        display: inline-block;
        padding-top: 0.2em;
        padding-right: 0.05em;
        padding-bottom: 0.1em;
        overflow: hidden;
        .letters {
          ::v-deep span {
            color: #1773FF;
            transform-origin: 50% 100%!important;
            display: inline-block!important;
            line-height: 1em!important;
          }
        }
      }
    }
    .text:hover {
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }
    img {
      display: block;
      width: 128px;
      height: 128px;
      position: absolute;
      right: -102px;
      bottom: -100px;
      animation: moveFinger 2s ease-in-out infinite;
    }
  }
  @keyframes moveFinger {
    0%, 100% {
      bottom: -90px;
    }
    50% {
      bottom: -100px; /* 调整这个值来改变手指移动的距离 */
    }
  }
}
</style>
