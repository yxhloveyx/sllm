<template>
  <div class="video">
    <img class="logo" src="../assets/img/gs-s.png" alt="" />
    <div class="content">
      <div class="leftContent">
        <div class="tips">
          <img src="../assets/img/tips.png" alt="">
          <div class="text">
            <div class="b">AI聚众平台视频生成说明</div>
            <div>接入全球热门的 AI 视频，AI聚众平台为用户提供一系列强大的视频编辑与生成功能。</div>
          </div>
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">视频模型</div>
        </div>
        <div class="modelBox">
          <div class="modelItem" :class="model === 'luma' ? 'active' : ''" @click="model = 'luma'">Luma</div>
          <div class="modelItem" :class="model === 'runway' ? 'active' : ''" @click="model = 'runway'">Runway</div>
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">描述您的视频内容</div>
        </div>
        <div class="textInput">
          <a-textarea placeholder="请输入您想要生成的视频内容" :rows="5" :max-length="500" v-model="text" />
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">视频图片</div>
        </div>
        <div class="uploadBox">
          <a-upload
            name="avatar"
            list-type="picture-card"
            class="avatar-uploader"
            :show-upload-list="false"
            :before-upload="beforeUpload"
            @change="handleChange"
          >
            <img v-if="imageUrl" :src="imageUrl" alt="avatar" />
            <div v-else>
              <a-icon :type="loading ? 'loading' : 'plus'" />
              <div class="ant-upload-text">
                上传首帧图片
              </div>
            </div>
          </a-upload>
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">视频时长</div>
        </div>
        <a-select v-model="seconds" :default-value="10" style="width: 100%">
          <a-select-option :value="5">
            5秒
          </a-select-option>
          <a-select-option :value="10">
            10秒
          </a-select-option>
        </a-select>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">视频角度</div>
        </div>
        <div class="groupBox">
          <div class="groupItem">
            <div class="text">左右</div>
            <div class="item" @click="group = 1" :class="group === 1 ? 'active' : ''">
              <img src="../assets/img/zjt.png" alt="" />
            </div>
            <div class="item" @click="group = 2" :class="group === 2 ? 'active' : ''">
              <img class="fz" src="../assets/img/zjt.png" alt="" />
            </div>
          </div>
          <div class="groupItem">
            <div class="text">倾斜</div>
            <div class="item" @click="group1 = 1" :class="group1 === 1 ? 'active' : ''">
              <img src="../assets/img/sjt.png" alt="" />
            </div>
            <div class="item" @click="group1 = 2" :class="group1 === 2 ? 'active' : ''">
              <img class="fz" src="../assets/img/sjt.png" alt="" />
            </div>
          </div>
        </div>
        <div class="groupBox">
          <div class="groupItem">
            <div class="text">旋转</div>
            <div class="item" @click="group2 = 1" :class="group2 === 1 ? 'active' : ''">
              <img src="../assets/img/xz1.png" alt="" />
            </div>
            <div class="item" @click="group2 = 2" :class="group2 === 2 ? 'active' : ''">
              <img class="fz" src="../assets/img/xz.png" alt="" />
            </div>
          </div>
          <div class="groupItem">
            <div class="text">变焦</div>
            <div class="item" @click="group3 = 1" :class="group3 === 1 ? 'active' : ''">
              <img src="../assets/img/fd.png" alt="" />
            </div>
            <div class="item" @click="group3 = 2" :class="group3 === 2 ? 'active' : ''">
              <img class="fz" src="../assets/img/sx.png" alt="" />
            </div>
          </div>
        </div>
        <div class="btn" @click="startVideo">生成视频</div>
      </div>
      <div class="rightContent">
        <div class="title">AI视频生成</div>
        <div class="cover" v-if="loading1">
          <chase></chase>
        </div>
        <video
          ref="videoBox"
          width="960"
          height="540"
          :src="videoUrl"
          controls
          autoplay
          preload
        ></video>
        <div class="descBox" v-if="videoUrl === 'https://file.302.ai/gpt/imgs/20241028/73b238b13f744c4c872d439b6459d976.mp4'">
          <div class="desc">{{ desc }}</div>
          <div class="btn" @click="text = desc">试一试</div>
        </div>
        <div class="imageBox" v-else>
          <div class="imageItem" v-for="(item, index) of previewUrls" :key="index">
            <img :src="item" alt="" v-viewer />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Chase from "@/components/chase.vue";
import {postDeepL, postVideo, getVideo} from "@/api";

function getBase64(img, callback) {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result));
  reader.readAsDataURL(img);
}
export default {
  name: "videoAI",
  components: {Chase},
  data() {
    return {
      model: "luma",
      text: "",
      imageUrl: "",
      loading: false,
      loading1: false,
      seconds: 10,
      group: "",
      group1: "",
      group2: "",
      group3: "",
      videoUrl: "https://file.302.ai/gpt/imgs/20241028/73b238b13f744c4c872d439b6459d976.mp4",
      desc: "在清晨的薄雾中，阳光透过树梢，洒下斑驳的光影，给大地披上了一层金色的薄纱。远处，青山如黛，层层叠叠地延伸至天际，与蔚蓝的天空融为一体。近处，小溪潺潺流水，清澈见底，溪畔野花竞相开放，红的、黄的、紫的，仿佛大地的调色盘。微风拂过，花香与泥土的芬芳交织在一起，清新怡人。此刻，天地如此静谧，仿佛时光在这一刻凝滞，令人心旷神怡",
      taskId: "",
      timer: null,
      previewUrls: []
    }
  },
  mounted() {
  },
  methods: {
    handleChange(info) {
      if (info.file.status === 'uploading') {
        this.loading = true;
        return;
      }
      if (info.file.status === 'done') {
        setTimeout(() => {
          getBase64(info.file.originFileObj, imageUrl => {
            this.imageUrl = imageUrl;
            this.loading = false;
          });
        }, 1500);
      }
    },
    beforeUpload(file) {
      this.loading = true;
      setTimeout(() => {
        getBase64(file, imageUrl => {
          this.imageUrl = imageUrl;
          this.loading = false;
        });
        return false;
      }, 1500);
    },
    startVideo() {
      if (this.loading1) {
        this.$message.warn("请等待上一个视频生成完成！");
        return
      }
      if (!this.text) {
        this.$message.warn("请输入您想要生成的视频内容！");
        return
      }
      const data = {
        "text": [this.text],
        "source_lang":"ZH",
        "target_lang":"EN"
      };
      this.loading1 = true;
      postDeepL(data).then(res => {
        if (res.data.translations) {
          const data1 = {
            text_prompt: res.data.translations[0].text,
            seconds: this.seconds,
            seed: "",
            init_image: this.imageUrl,
            image_as_end_frame: false
          };
          if (!this.imageUrl) {
            delete data1.init_image;
            delete data1.image_as_end_frame;
          }
          postVideo(data1).then(res => {
            if (res.data.task.status === "PENDING" || res.data.task.status === "RUNNING") {
              this.taskId = res.data.task.id;
              this.timer = setInterval(() => {
                getVideo({id: this.taskId}).then(res => {
                  if (res.data.task.status === "SUCCEEDED") {
                    this.videoUrl = res.data.task.artifacts[0].url;
                    this.previewUrls = res.data.task.artifacts[0].previewUrls;
                    this.loading1 = false;
                    clearInterval(this.timer);
                  }
                }).catch(() => {
                  this.loading1 = false;
                  this.$message.error("出了点小问题，请重试！");
                  clearInterval(this.timer);
                })
              }, 10000);
            } else {
              this.loading1 = false;
              this.$message.error("出了点小问题，请重试！");
            }
          }).catch((res) => {
            this.loading1 = false;
            this.$message.error(res.data.error.message);
          })
        }
      }).catch((res) => {
        this.loading1 = false;
        this.$message.error(res.data.error.message);
      })
    }
  }
}
</script>

<style lang="less" scoped>
.video {
  width: 100%;
  height: 100%;
  background: url("../assets/img/图层27.png") no-repeat center;
  background-size: 100% 100%;
  .logo {
    width: 152px;
    height: 57px;
    position: absolute;
    top: 23px;
    left: 30px;
  }
  .content {
    position: absolute;
    top: 90px;
    left: 30px;
    right: 30px;
    bottom: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .leftContent {
      width: 22%;
      height: 100%;
      background: #FFFFFF;
      border-radius: 30px;
      padding: 20px 20px;
      .tips {
        padding: 13px;
        display: flex;
        background: #FFF7F2;
        border-radius: 5px;
        img {
          display: block;
          width: 52px;
          height: 52px;
          margin-right: 15px;
        }
        .text {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          font-size: 12px;
          color: #666666;
          .b {
            font-weight: bold;
            font-size: 14px;
            color: #000000;
          }
        }
      }
      .titleBox {
        display: flex;
        align-items: center;
        margin-top: 20px;
        margin-bottom: 15px;
        .blue {
          width: 3px;
          height: 14px;
          background: #3969E7;
          border-radius: 2px;
          margin-right: 5px;
        }
        .text {
          font-size: 14px;
          color: #000000;
          font-weight: bold;
        }
        ::v-deep img {
          height: 14px;
          display: block;
          margin-left: 8px;
        }
      }
      .modelBox {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .modelItem {
          cursor: pointer;
          width: 168px;
          height: 38px;
          line-height: 38px;
          text-align: center;
          background: #FFFFFF;
          border-radius: 5px;
          border: 1px solid #E3E3E3;
          font-size: 14px;
          color: #333333;
        }
        .active {
          border: 1px solid #3969E7;
        }
      }
      .textInput {
        height: 100px;
        background: #FFFFFF;
        ::v-deep textarea {
          resize: none;
          border-radius: 5px;
          //border: 1px solid #E3E3E3;
          outline: none;
        }
      }
      .uploadBox {
        display: flex;
        align-items: center;
        ::v-deep img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
      .groupBox {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 15px;
        .groupItem {
          width: 46%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .text {
            font-size: 14px;
            color: #333333;
          }
          .item {
            cursor: pointer;
            width: 53px;
            height: 38px;
            background: #FFFFFF;
            border-radius: 5px;
            border: 1px solid #E3E3E3;
            display: flex;
            align-items: center;
            justify-content: center;
            img {
              display: block;
            }
            .fz {
              transform: rotate(180deg);
            }
          }
          .active {
            border: 1px solid #3969E7;
          }
        }
      }
      .btn {
        width: 360px;
        height: 40px;
        margin: 25px auto 0;
        line-height: 40px;
        text-align: center;
        background: linear-gradient(45deg, #436CF7 0%, #2D3BEC 100%);
        border-radius: 5px;
        font-size: 16px;
        color: #FFFFFF;
        letter-spacing: 2px;
        cursor: pointer;
      }
    }
    .rightContent {
      width: 76%;
      height: 100%;
      background: #FFFFFF;
      border-radius: 30px;
      padding: 35px;
      position: relative;
      overflow: hidden;
      .title {
        font-size: 24px;
        color: #080809;
        font-weight: bold;
      }
      .cover {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        z-index: 4;
        .chase {
          width: 100px;
          height: 100px;
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          margin: auto;
        }
      }
      video {
        object-fit: fill;
        margin: 25px auto 0;
        display: flex;
      }
      .imageBox {
        margin-top: 50px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-around;
        .imageItem {
          width: 18%;
          height: 250px;
          border-radius: 10px;
          overflow: hidden;
          cursor: pointer;
          img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: all 1s;
          }
        }
        .imageItem:hover img {
          transform: scale(1.2);
        }
      }
      .descBox {
        margin-top: 50px;
        width: 100%;
        min-height: 250px;
        background: #EFEFF7;
        border-radius: 10px;
        padding: 40px;
        position: relative;
        .desc {
          font-size: 18px;
          color: #333333;
          line-height: 36px;
        }
        .btn {
          width: 168px;
          height: 40px;
          background: linear-gradient(45deg, #436CF7 0%, #2D3BEC 100%);
          border-radius: 5px;
          font-size: 16px;
          color: #FFFFFF;
          line-height: 40px;
          text-align: center;
          position: absolute;
          left: 0;
          right: 0;
          bottom: 40px;
          margin: auto;
          cursor: pointer;
        }
      }
    }
  }
}
</style>
