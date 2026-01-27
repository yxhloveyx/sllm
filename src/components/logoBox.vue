<template>
  <div class="logoBox">
    <cube></cube>
    <img src="../assets/img/gs.png" alt="" />
  </div>
</template>

<script>
import cube from "@/components/cube.vue";

export default {
  name: "logoBox",
  components: {cube}
}
</script>

<style lang="less" scoped>
.logoBox {
  position: absolute;
  top: 40px;
  left: 60px;
  display: flex;
  align-items: center;
  img {
    width: fit-content;
    height: 86px;
    display: block;
    margin-left: 30px;
  }
}
</style>
