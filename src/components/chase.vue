<template>
  <div class="chase"></div>
</template>

<script>
export default {
  name: "chase"
}
</script>

<style lang="less" scoped>
:root {
  --primary: #fafafa;
}
.chase {
  position: relative; }
.chase:after, .chase:before {
  content: '';
  height: 30px;
  width: 30px;
  display: block;
  -webkit-animation: out .5s backwards, spin 1.25s .5s infinite ease;
  animation: out .5s backwards, spin 1.25s .5s infinite ease;
  border: 5px solid #fafafa;
  border-radius: 100%;
  -webkit-box-shadow: 0 -40px 0 -5px #fafafa;
  box-shadow: 0 -40px 0 -5px #fafafa;
  position: absolute; }
.chase:after {
  -webkit-animation-delay: 0s, 1.25s;
  animation-delay: 0s, 1.25s; }

@-webkit-keyframes out {
  from {
    -webkit-box-shadow: 0 0 0 -5px #fafafa;
    box-shadow: 0 0 0 -5px #fafafa; } }

@keyframes out {
  from {
    -webkit-box-shadow: 0 0 0 -5px #fafafa;
    box-shadow: 0 0 0 -5px #fafafa; } }

@-webkit-keyframes spin {
  to {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg); } }

@keyframes spin {
  to {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg); } }
</style>
