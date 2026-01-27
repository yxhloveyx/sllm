<template>
  <div class="dots-flow"></div>
</template>

<script>
export default {
  name: "dotFlow"
}
</script>

<style lang="less" scoped>
.dots-flow:before {
  -webkit-animation: dots-flow .85s infinite ease;
  animation: dots-flow .85s infinite ease;
  border-radius: 100%;
  content: '';
  height: 16px;
  position: absolute;
  top: 50%;
  left: 50%;
  -webkit-transform: translate(-50%, -40px);
  transform: translate(-50%, -40px);
  width: 16px; }

@-webkit-keyframes dots-flow {
  0%, 100% {
    -webkit-box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 0 white;
    box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 0 white; }
  35% {
    -webkit-box-shadow: -26px 32px 0 4px rgb(105, 123, 237), 0px 32px 0 0 white, 26px 32px 0 0 white;
    box-shadow: -26px 32px 0 4px rgb(105, 123, 237), 0px 32px 0 0 white, 26px 32px 0 0 white; }
  50% {
    -webkit-box-shadow: -26px 32px 0 0 white, 0px 32px 0 4px rgb(105, 123, 237), 26px 32px 0 0 white;
    box-shadow: -26px 32px 0 0 white, 0 32px 0 4px rgb(105, 123, 237), 26px 32px 0 0 white; }
  65% {
    -webkit-box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 4px rgb(105, 123, 237);
    box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 4px rgb(105, 123, 237); } }

@keyframes dots-flow {
  0%, 100% {
    -webkit-box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 0 white;
    box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 0 white; }
  35% {
    -webkit-box-shadow: -26px 32px 0 4px rgb(105, 123, 237), 0px 32px 0 0 white, 26px 32px 0 0 white;
    box-shadow: -26px 32px 0 4px rgb(105, 123, 237), 0px 32px 0 0 white, 26px 32px 0 0 white; }
  50% {
    -webkit-box-shadow: -26px 32px 0 0 white, 0px 32px 0 4px rgb(105, 123, 237), 26px 32px 0 0 white;
    box-shadow: -26px 32px 0 0 white, 0px 32px 0 4px rgb(105, 123, 237), 26px 32px 0 0 white; }
  65% {
    -webkit-box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 4px rgb(105, 123, 237);
    box-shadow: -26px 32px 0px 0 white, 0px 32px 0 0 white, 26px 32px 0 4px rgb(105, 123, 237); } }
</style>
