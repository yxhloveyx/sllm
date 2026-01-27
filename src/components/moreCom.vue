<template>
  <div class="more">
    <img class="arrow" src="../assets/img/arrow.png" alt="" />
    <div class="box" @click="open"></div>
  </div>
</template>

<script>
export default {
  name: "moreCom",
  methods: {
    open() {
      // window.open("https://yayu-all.tools302.com?region=1&pwd=9555");
      window.open("http://192.168.101.120/datasets");
    }
  }
}
</script>

<style lang="less" scoped>
.more {
  width: 180px;
  height: 60px;
  background: white;
  position: fixed;
  right: -130px;
  top: 30px;
  border-radius: 50px 0 0 50px;
  transition: all 1s;
  .arrow {
    position: absolute;
    left: 10px;
    width: 40px;
    height: 40px;
    top: 0;
    bottom: 0;
    margin: auto;
    transition: all 0.5s;
  }
  .box {
    width: 140px;
    height: 60px;
    position: absolute;
    left: 60px;
    top: 0;
    bottom: 0;
    margin: auto;
    background: url("../assets/img/cs.png") no-repeat center;
    background-size: 100% 100%;
    cursor: pointer;
  }
}
.more:hover {
  right: 20px;
}
.more:hover .arrow{
  transform: rotate(180deg);
}
</style>
