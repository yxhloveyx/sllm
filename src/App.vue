<template>
<!--  <v-scale-screen-->
<!--    :width="clientWidth"-->
<!--    :height="clientHeight"-->
<!--    :fullScreen="true"-->
<!--  >-->
    <div id="app">
      <div class="app-content">
        <transition name="page" mode="out-in">
          <router-view :key="$route.fullPath"></router-view>
        </transition>
        <transition name="navCard" mode="out-in">
          <NavCard v-if="$route.name === 'chat' || $route.name === 'draw' || $route.name === 'radio' || $route.name === 'video'"></NavCard>
        </transition>
        <more-com  v-if="$route.name !== 'chatNew'"></more-com>
      </div>
    </div>
<!--  </v-scale-screen>-->
</template>

<script>
import NavCard from "@/components/nav.vue";
import MoreCom from "@/components/moreCom.vue";

export default {
  name: "App",
  components: {MoreCom, NavCard},
  data() {
    return {
      clientWidth: 1920,
      clientHeight: 1080
    };
  },
  created() {
    if (document.documentElement.clientWidth >= 1920) {
      this.clientWidth = window.screen.width;
    }
    if (document.documentElement.clientHeight >= 1080) {
      this.clientHeight = window.screen.height;
    }
  },
};
</script>

<style lang="less">
html,
body {
  width: 100%;
  height: 100%;
}
//@media only screen and (max-height: 1080px) {
//  body {
//    zoom: 75%;
//  }
//}
#app {
  width: 100%;
  height: 100%;
  background-size: 100% 100%;
}
.app-content {
  height: calc(100%);
  overflow-y: auto;
}
.page-enter-active, .page-leave-active {
  transition: opacity .5s, transform .5s;
}
.page-enter /* 进入开始时 */, .page-leave-to /* 离开完成时 */ {
  opacity: 0;
  transform: translateX(30px);
}
.navCard-enter-active, .navCard-leave-active {
  transition: opacity 1.5s, transform 1.5s;
}
.navCard-enter /* 进入开始时 */, .navCard-leave-to /* 离开完成时 */ {
  opacity: 0;
  transform: translateY(30px);
}
</style>
<script setup>
</script>
