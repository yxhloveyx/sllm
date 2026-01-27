<template>
  <div class="demo">
    <h1>上传文件并读取文字内容</h1>
    <input type="file" ref="fileInput" @change="handleFileUpload" accept=".doc,.docx,.pptx,.pdf" />
    <textarea v-model="pptText" rows="20" cols="80" readonly></textarea>
  </div>
</template>

<script>
import { readPPTContent } from "@/utils/readPPT.js";
import { readDocxContent } from '@/utils/readDoc.js';
import { readPdfContent } from '@/utils/readPdf.js';
export default {
  name: "demo",
  data() {
    return {
      pptText: ''
    }
  },
  methods: {
    uploadPPT() {
      this.$refs.fileInput.click();
    },
    async handleFileUpload(event) {
      const file = event.target.files[0];
      let textContent = '';
      if (file) {
        try {
          if (file.name.endsWith('.doc')) {
            console.error('请先将doc格式转为docx再上传');
          } else if (file.name.endsWith('.docx')) {
            textContent = await readDocxContent(file);
          } else if (file.name.endsWith('.pptx')) {
            textContent = await readPPTContent(file);
          } else if (file.name.endsWith('.pdf')) {
            textContent = await readPdfContent(file);
          } else {
            console.error('不支持的文件类型');
            return;
          }
          this.pptText = textContent;
        } catch (error) {
          console.error('文字解析失败', error);
        }
      }
    }
  }
}
</script>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;
}

textarea {
  margin-top: 20px;
  padding: 10px;
  font-size: 16px;
}
</style>
