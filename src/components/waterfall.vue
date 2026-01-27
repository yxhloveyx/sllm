<template>
  <div class="waterfall">
    <div v-for="item in 10"></div>
  </div>
</template>

<script>
export default {
  name: "waterfall"
}
</script>

<style lang="less" scoped>
@-webkit-keyframes waterfall {
  0% {
    opacity: 0;
    -webkit-transform: translateY(-250%);
    transform: translateY(-250%); }
  40%,
  60% {
    opacity: 1;
    -webkit-transform: translateY(0);
    transform: translateY(0); }
  100% {
    opacity: 0;
    -webkit-transform: translateY(250%);
    transform: translateY(250%); } }
@keyframes waterfall {
  0% {
    opacity: 0;
    -webkit-transform: translateY(-250%);
    transform: translateY(-250%); }
  40%,
  60% {
    opacity: 1;
    -webkit-transform: translateY(0);
    transform: translateY(0); }
  100% {
    opacity: 0;
    -webkit-transform: translateY(250%);
    transform: translateY(250%); } }
.waterfall {
  position: relative;
  top: 5px;
  width: 100%;
  height: 30px;
  margin: auto;
  display: flex;
  justify-content: space-around;
}
.waterfall div {
  -webkit-animation: waterfall 1.5s infinite;
  animation: waterfall 1.5s infinite;
  background-color: white;
  height: 20px;
  left: 50%;
  //margin-top: -10px;
  opacity: 0;
  //position: absolute;
  //top: 50%;
  width: 20px; }
.waterfall div:nth-of-type(1) {
  -webkit-animation-delay: 0.25s;
  animation-delay: 0.25s;
  //margin-left: -10px;
}
.waterfall div:nth-of-type(2) {
  -webkit-animation-delay: 0.5s;
  animation-delay: 0.5s;
  //margin-left: 15px;
}
.waterfall div:nth-of-type(3) {
  -webkit-animation-delay: 0.75s;
  animation-delay: 0.75s;
  //margin-left: -35px;
}
.waterfall div:nth-of-type(4) {
  -webkit-animation-delay: 1s;
  animation-delay: 1s;
  //margin-left: 40px;
}
.waterfall div:nth-of-type(5) {
  -webkit-animation-delay: 1.25s;
  animation-delay: 1.25s;
  //margin-left: -60px;
}
.waterfall div:nth-of-type(6) {
  -webkit-animation-delay: 1.5s;
  animation-delay: 1.5s;
  //margin-left: -80px;
}
.waterfall div:nth-of-type(7) {
  -webkit-animation-delay: 1.75s;
  animation-delay: 1.75s;
}
.waterfall div:nth-of-type(8) {
  -webkit-animation-delay: 2s;
  animation-delay: 2s;
}
.waterfall div:nth-of-type(9) {
  -webkit-animation-delay: 2.25s;
  animation-delay: 2.25s;
}
.waterfall div:nth-of-type(10) {
  -webkit-animation-delay: 2.5s;
  animation-delay: 2.5s;
}
</style>
