<template>
  <div class="textEffectLine">
    <h1 class="ml11">
    <span class="text-wrapper">
      <span class="line line1"></span>
      <span class="letters">Hi，{{noon}}好！我是您的专属AI生成伙伴</span>
    </span>
    </h1>
  </div>
</template>

<script>
export default {
  name: "textEffectLine",
  data() {
    return {
      noon: ""
    }
  },
  mounted() {
    // 获取当前时间
    let now = new Date();
    // 获取当前小时数
    let hour = now.getHours();
    // 判断当前时间是上午还是下午
    if (hour >= 0 && hour < 12) {
      this.noon = "上午";
    } else {
      this.noon = "下午";
    }
    this.$nextTick(() => {
      var textWrapper = document.querySelector('.ml11 .letters');
      textWrapper.innerHTML = textWrapper.textContent.replace(/([^\x00-\x80]|\w)/g, "<span class='letter'>$&</span>");

      anime.timeline({loop: true})
        .add({
          targets: '.ml11 .line',
          scaleY: [0,1],
          opacity: [0.5,1],
          easing: "easeOutExpo",
          duration: 700
        })
        .add({
          targets: '.ml11 .line',
          translateX: [0, document.querySelector('.ml11 .letters').getBoundingClientRect().width + 10],
          easing: "easeOutExpo",
          duration: 700,
          delay: 100
        }).add({
        targets: '.ml11 .letter',
        opacity: [0,1],
        easing: "easeOutExpo",
        duration: 600,
        offset: '-=775',
        delay: (el, i) => 34 * (i+1)
      }).add({
        targets: '.ml11',
        opacity: 0,
        duration: 1000,
        easing: "easeOutExpo",
        delay: 1000
      });
    })
  }
}
</script>

<style lang="less" scoped>
.textEffectLine {
  h1 {
    margin-bottom: 0!important;
  }
  .ml11 {
    font-weight: 700;
    font-size: 44px;
  }
  .ml11 .text-wrapper {
    position: relative;
    display: inline-block;
    padding-top: 0.1em;
    padding-right: 0.05em;
    padding-bottom: 0.15em;
  }
  .ml11 .line {
    opacity: 0;
    position: absolute;
    left: 0;
    height: 100%;
    width: 3px;
    background-color: #000;
    transform-origin: 0 50%;
  }
  .ml11 .line1 {
    top: 0;
    left: 0;
  }
  .ml11 .letter {
    display: inline-block;
    line-height: 1em;
  }
}
</style>
