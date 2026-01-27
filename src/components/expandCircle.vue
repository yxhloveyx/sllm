<template>
  <div class="container">
    <div class="circle" @mouseenter="expandCircle" @mouseleave="expandCircleH"></div>
  </div>
</template>

<script>
export default {
  name: 'ExpandCircle',
  methods: {
    expandCircle(event) {
      const circle = event.target;
      circle.style.width = '3000px';
      circle.style.height = '3000px';
      circle.style.borderRadius = '50%';
      circle.style.top = '-1800px';
      circle.style.right = '-1800px';
      circle.style.transition = 'all 0.2s ease-out';
    },
    expandCircleH(event) {
      const circle = event.target;
      circle.style.width = '50px';
      circle.style.height = '50px';
      circle.style.borderRadius = '50%';
      circle.style.top = '50px';
      circle.style.right = '50px';
      circle.style.transition = 'all 0.2s ease-out';
    }
  }
}
</script>

<style lang="less" scoped>
.container {
  position: fixed;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.circle {
  width: 50px;
  height: 50px;
  background-color: #007bff;
  border-radius: 50%;
  transition: all 0.5s ease-out;
  position: fixed;
  top: 50px;
  right: 50px;
  cursor: pointer;
}
</style>
