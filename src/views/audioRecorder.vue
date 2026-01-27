<template>
  <div style="visibility: hidden">
    <button @click="startListening" :disabled="listening">开始监听</button>
    <button @click="stopListening" :disabled="!listening">停止监听</button>
    <p v-if="transcription">{{ transcription }}</p>
    <p v-if="errorMessage" style="color: red;">{{ errorMessage }}</p>
  </div>
</template>

<script>
// import annyang from 'annyang';

export default {
  data() {
    return {
      listening: false,
      transcription: '',
      errorMessage: ''
    };
  },
  methods: {
    startListening() {
      if (!annyang) {
        this.$message.error('您的浏览器不支持语音识别功能！');
        this.errorMessage = '您的浏览器不支持语音识别功能。';
        return;
      }

      // 添加回调函数
      annyang.addCallback('result', (userSaid) => {
        this.transcription = userSaid[0];
      });

      // 开始监听
      annyang.start();
      this.listening = true;
    },
    stopListening() {
      if (annyang) {
        annyang.abort();
        this.listening = false;
      }
    }
  },
  mounted() {
    // 初始化 annyang
    if (annyang) {
      // 添加命令
      // annyang.addCommands({
      //   '你好': () => {
      //     alert('你好！');
      //   }
      // });
      // 添加错误回调
      annyang.addCallback('error', (error) => {
        if (error.error === 'aborted') {
          this.$message.info('已停止语音识别。');
          return;
        } else {
          this.$message.error(`语音识别错误: ${error.error}`);
          this.errorMessage = `语音识别错误: ${error.error}`;
        }
        console.error('语音识别错误:', error);
      });
      // 设置自动结束监听
      annyang.setLanguage('zh-CN');
      annyang.autoRestart = true;
    } else {
      this.$message.error('您的浏览器不支持语音识别功能！');
      this.errorMessage = '您的浏览器不支持语音识别功能。';
    }
  }
};
</script>

<style scoped>
button {
  margin: 5px;
}
</style>
