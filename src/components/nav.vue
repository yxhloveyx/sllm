<template>
  <div class="nav" @mouseleave="show = false">
    <img @mouseenter="show = true" @click="show = !show" class="aiImg" src="../assets/img/组15.png" alt="" />
    <img @click="toPage('chat')" v-if="show" class="navImg chat" src="../assets/img/chatL.png" alt="" />
    <img @click="toPage('draw')" v-if="show" class="navImg draw" src="../assets/img/drawL.png" alt="" />
    <img @click="toPage('video')" v-if="show" class="navImg video" src="../assets/img/videoL.png" alt="" />
    <img @click="toPage('radio')" v-if="show" class="navImg radio" src="../assets/img/radioL.png" alt="" />
  </div>
</template>

<script>
export default {
  name: "navCard",
  data() {
    return {
      show: false
    }
  },
  watch: {
    '$route.name': function(newName) {
      this.show = false;
    }
  },
  methods: {
    toPage(name) {
      if (this.$route.name === name) return;
      this.$router.replace({name});
    }
  }
}
</script>

<style lang="less" scoped>
.nav {
  position: absolute;
  bottom: 30px;
  left: 30px;
  width: 190px;
  height: 310px;
  .aiImg {
    cursor: pointer;
    display: block;
    position: absolute;
    width: 144px;
    height: 140px;
    left: -22px;
    bottom: 0;
    top: 0;
    margin: auto;
  }
  .navImg {
    display: block;
    width: 86px;
    height: 86px;
    position: absolute;
    opacity: 0;
    transform: scale(0);
    animation: bounceIn 1s ease-out forwards;
    cursor: pointer;
  }
  .chat {
    top: 0;
    left: 0;
    animation-delay: 0s;
  }
  .draw {
    top: 55px;
    right: 0;
    animation-delay: 0.3s;
  }
  .video {
    bottom: 55px;
    right: 0;
    animation-delay: 0.6s;
  }
  .radio {
    bottom: 0;
    left: 0;
    animation-delay: 0.9s;
  }
  @keyframes bounceIn {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    50% {
      opacity: 1;
      transform: scale(1.2);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
}
</style>
