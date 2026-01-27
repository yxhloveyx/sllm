<template>
  <div class="draw">
    <img class="logo" src="../assets/img/gs-s.png" alt="" />
    <div class="content">
      <div class="leftContent">
        <div class="tips">
          <img src="../assets/img/tips.png" alt="">
          <div class="text">
            <div class="b">AI聚众平台图片生成说明</div>
            <div>接入全球热门的 AI 图片，AI聚众平台为用户提供一系列强大的图片编辑与生成功能。</div>
          </div>
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">描述您的图片内容</div>
        </div>
        <div class="textInput">
          <a-textarea placeholder="描述想要生成的内容，比如主体、背景、颜色、 风格等。" :rows="5" :max-length="500" v-model="text" />
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">风格</div>
        </div>
        <div class="duckBox">
          <div class="duckItem" v-for="item in 12" @click="choose(item)">
            <div class="imgBox">
              <figure class="imghvr-zoom-out">
                <img :src="require(`../assets/img/duck/duck${item}.png`)" alt="" />
                <figcaption>
                  <div class="text">{{desc[item]}}</div>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">图片大小</div>
        </div>
        <a-select v-model="image_size" default-value="1024x1024" style="width: 100%">
          <a-select-option value="1024x1024">
            1024x1024
          </a-select-option>
          <a-select-option value="1024x2048">
            1024x2048
          </a-select-option>
          <a-select-option value="1536x1024">
            1536x1024
          </a-select-option>
          <a-select-option value="1536x2048">
            1536x2048
          </a-select-option>
          <a-select-option value="1152x2048">
            1152x2048
          </a-select-option>
          <a-select-option value="2048x1152">
            2048x1152
          </a-select-option>
        </a-select>
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">推理步骤</div>
          <a-tooltip>
            <template slot="title">
              提示：推理步骤越多，生成的图像质量越高，但生成结果需要更多的时间。如果你想要更快的结果，你可以使用更少的步骤，范围1到100，默认20
            </template>
            <img src="../assets/img/help.png" alt="">
          </a-tooltip>
        </div>
        <a-input-number v-model="num_inference_steps" :min="1" :max="100" style="width: 100%" />
        <div class="titleBox">
          <div class="blue"></div>
          <div class="text">权衡值</div>
          <a-tooltip>
            <template slot="title">
              提示：生成的图像与输入提示的紧密程度与输入的多样性之间的权衡。它的典型值在7.5左右。增加的比例越多，图像的质量就会越高，但是你得到的输出就会越少，范围0到100，默认7.5
            </template>
            <img src="../assets/img/help.png" alt="">
          </a-tooltip>
        </div>
        <a-input-number v-model="guidance_scale" :min="0" :max="100" style="width: 100%" />
        <div class="btnBox" @click="sendImg">生成图片</div>
      </div>
      <div class="rightContent">
        <div class="title">AI图片生成</div>
        <template v-if="!startImg">
          <div class="noData">
            <img src="../assets/img/paint.png" alt="" />
            <div class="text">
              在左侧输入灵感创意
              <div class="dot"></div>
              <div class="dot"></div>
              <div class="dot"></div>
            </div>
          </div>
          <div class="line"></div>
          <div class="insBox">
            <div class="titleBox">
              <div class="blue"></div>
              灵感配方
            </div>
            <div class="hyp" @click="changeImg">换一批</div>
            <div class="imageBox" v-if="showImg">
              <div class="imageItem" v-for="(item, index) of imageList.slice(0, 5)" :key="index" :style="{ animationDelay: `${index * 0.3}s` }">
                <img :src="require(`../assets/img/imageBox/${item.num}.png`)" alt="" v-viewer />
                <div class="btn" @click="drawT(item.desc)">画同款</div>
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="dataImg">
            <div class="dataItem" v-for="(item, index) of dataList" :key="index">
              <img v-if="item.url" :src="item.url" alt="" v-viewer />
              <template v-else>
                <push-pop></push-pop>
                <div class="loading">
                  生成中
                  <div class="dot"></div>
                  <div class="dot"></div>
                  <div class="dot"></div>
                </div>
              </template>
              <div v-if="item.url" class="downBtn" @click="download(item.url)">下载</div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import PushPop from "@/components/pushPop.vue";
import {postDeepL, postPicture} from "@/api";

export default {
  name: "draw",
  components: {PushPop},
  data() {
    return {
      startImg: false,
      ending: false,
      text: "",
      desc: ['','照片','电影感','极简风','霓虹','柔焦','活力','梦幻','3D','渐变','合成器浪潮','油画','剪纸'],
      image_size: "1024x1024",
      num_inference_steps: 20,
      guidance_scale: 7.5,
      imageList: [
        {
          desc: "用电影风格画一个宇航员在月球上",
          num: 1
        },
        {
          desc: "通过艺术构图的方式画出山水画",
          num: 2
        },
        {
          desc: "通过光的折射画出城市的远景",
          num: 3
        },
        {
          desc: "通过烟雾感画出梦想科技",
          num: 4
        },
        {
          desc: "通过复杂的颜色和霓虹风格画一个女孩",
          num: 5
        },
        {
          desc: "通过简单的风格画一对结婚的情侣",
          num: 6
        },
        {
          desc: "通过极简风画一个房子",
          num: 7
        },
        {
          desc: "用剪纸风格画一个女孩",
          num: 8
        },
        {
          desc: "用卡通风格画一个女孩和许多橘子",
          num: 9
        },
        {
          desc: "卡通风格画一个女孩和两只猫",
          num: 10
        }
      ],
      showImg: true,
      dataList: [
        {
          url: ""
        },
        {
          url: ""
        },
        {
          url: ""
        },
        {
          url: ""
        }
      ]
    }
  },
  mounted() {
  },
  methods: {
    choose(item) {
      this.text += '#' + this.desc[item];
    },
    changeImg() {
      this.showImg = false;
      this.imageList = this.imageList.reverse();
      this.$nextTick(() => {
        this.showImg = true;
      });
    },
    sendImg() {
      if (this.startImg && !this.ending) {
        this.$message.warn("请等待图片生成完成！");
        return
      }
      if (!this.text) {
        this.$message.warn("请输入图片描述！");
        return
      }
      if (!this.num_inference_steps) {
        this.$message.warn("请输入正整数的推理步骤！");
        return
      }
      if (!this.guidance_scale) {
        this.$message.warn("请输入权衡值！");
        return
      }
      this.startImg = true;
      this.deepL(this.text);
    },
    drawT(val) {
      this.num_inference_steps = 20;
      this.guidance_scale = 7.5;
      this.startImg = true;
      this.deepL(val);
    },
    deepL(val) {
      const data = {
        "text":[val],
        "source_lang":"ZH",
        "target_lang":"EN"
      };
      postDeepL(data).then(res => {
        if (res.data.translations) {
          this.drawPic(res.data.translations[0].text);
        }
      }).catch(() => {
        this.$message.error("出了点小问题，请重试！");
        this.startImg = false;
      })
    },
    drawPic(val) {
      const data = {
        "prompt": val,
        "image_size": this.image_size,
        "batch_size": 4,
        "num_inference_steps": this.num_inference_steps,
        "guidance_scale": this.guidance_scale
      };
      postPicture(data).then(res => {
        console.log(res);
        if (res.data.images) {
          this.dataList = res.data.images || [];
          this.ending = true;
        }
      }).catch(() => {
        this.$message.error("出了点小问题，请重试！");
        this.startImg = false;
      })
    },
    async download(url, filename) {
      try {
        const response = await fetch(url);
        const blob = await response.blob();

        // 创建一个临时的 a 标签
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename || 'ai.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (error) {
        this.$message.error('下载失败，请重试！');
      }
    }
  }
}
</script>

<style lang="less" scoped>
.draw {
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
        margin-top: 12px;
        margin-bottom: 12px;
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
      .duckBox {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        .duckItem {
          width: 80px;
          display: flex;
          flex-direction: column;
          margin-bottom: 14px;
          cursor: pointer;
          .imgBox {
            width: 80px;
            height: 80px;
            border-radius: 5px;
            overflow: hidden;
            position: relative;
            img {
              display: block;
              width: 100%;
              height: 100%;
              border-radius: 5px;
              object-fit: cover;
            }
            figure {
              width: 100%;
              background: #fccf72;
            }
            ::v-deep figcaption {
              background: #fff7f2;
              color: black;
              border-radius: 5px;
              div {
                position: absolute;
                left: 0;
                right: 0;
                top: 0;
                bottom: 0;
                font-size: 13px;
                width: fit-content;
                height: fit-content;
                margin: auto;
              }
            }
          }
        }
      }
      .btnBox {
        margin-top: 20px;
        width: 100%;
        height: 40px;
        line-height: 40px;
        background: linear-gradient(45deg, #436CF7 0%, #2D3BEC 100%);
        border-radius: 5px;
        text-align: center;
        font-size: 16px;
        color: #FFFFFF;
        cursor: pointer;
        letter-spacing: 2px;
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
      .noData {
        position: absolute;
        top: 120px;
        left: 0;
        right: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        img {
          width: 260px;
          display: block;
          margin-bottom: 28px;
        }
        .text {
          display: flex;
          align-items: flex-end;
          font-size: 18px;
          color: #4D4D4D;
          .dot {
            width: 5px;
            height: 5px;
            border-radius: 50%;
            margin-left: 5px;
            position: relative;
            top: -5px;
          }
          .dot:nth-child(1) {
            background: #EA5736;
          }
          .dot:nth-child(2) {
            background: #1258F2;
          }
          .dot:nth-child(3) {
            background: #47C478;
          }
        }
      }
      .line {
        height: 2px;
        background: #E6E6E6;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
      }
      .insBox {
        position: absolute;
        bottom: 35px;
        right: 30px;
        left: 30px;
        margin: auto;
        .titleBox {
          display: flex;
          align-items: center;
          font-size: 18px;
          color: #000000;
          font-weight: bold;
          margin-bottom: 10px;
          .blue {
            width: 4px;
            height: 18px;
            background: #3969E7;
            border-radius: 2px;
            margin-right: 9px;
          }
        }
        .hyp {
          cursor: pointer;
          position: absolute;
          right: 0;
          top: 4px;
          font-size: 14px;
          color: #3969E7;
        }
        .imageBox {
          display: flex;
          justify-content: space-between;
          width: 100%;
          height: 350px;
          .imageItem {
            width: 19%;
            height: 100%;
            border-radius: 10px;
            overflow: hidden;
            cursor: pointer;
            opacity: 0;
            transform: scale(0.5);
            animation: fadeInAndScale 1s forwards;
            position: relative;
            img {
              display: block;
              width: 100%;
              height: 100%;
              object-fit: cover;
              transition: 1s all;
            }
            .btn {
              width: 190px;
              height: 40px;
              line-height: 40px;
              text-align: center;
              background: linear-gradient(90deg, #197FFE 0%, #0467FD 100%);
              border-radius: 5px;
              position: absolute;
              right: 30px;
              left: 30px;
              bottom: 20px;
              margin: auto;
              font-size: 16px;
              color: #FFFFFF;
              letter-spacing: 2px;
              transition: all 1s;
              transform: scale(0);
            }
          }
          .imageItem:hover img {
            transform: scale(1.2);
          }
          .imageItem:hover .btn {
            transform: scale(1);
          }
          @keyframes fadeInAndScale {
            0% {
              opacity: 0;
              transform: scale(0.5);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
        }
      }
      .dataImg {
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: absolute;
        left: 35px;
        right: 35px;
        bottom: 0;
        top: 0;
        margin: auto;
        height: 550px;
        .dataItem {
          width: 24%;
          height: 100%;
          background: #F5F6FF;
          border-radius: 10px;
          overflow: hidden;
          position: relative;
          .downBtn {
            cursor: pointer;
            width: 190px;
            height: 40px;
            line-height: 40px;
            text-align: center;
            background: linear-gradient(90deg, #197FFE 0%, #0467FD 100%);
            border-radius: 5px;
            position: absolute;
            right: 30px;
            left: 30px;
            bottom: 20px;
            margin: auto;
            font-size: 16px;
            color: #FFFFFF;
            letter-spacing: 4px;
            transition: all 1s;
            transform: scale(0);
          }
          img {
            cursor: pointer;
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .loading {
            width: fit-content;
            height: fit-content;
            display: flex;
            align-items: flex-end;
            font-size: 18px;
            color: #1A1A1A;
            position: absolute;
            left: 0;
            right: 0;
            top: 100px;
            bottom: 0;
            margin: auto;
            .dot {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              margin-left: 5px;
              position: relative;
              top: -3px;
            }
            .dot:nth-child(1) {
              background: #EA5736;
            }
            .dot:nth-child(2) {
              background: #1258F2;
            }
            .dot:nth-child(3) {
              background: #47C478;
            }
          }
          .push-pop {
            position: absolute;
            left: 0;
            right: 0;
            top: 0;
            bottom: 40px;
            margin: auto;
          }
        }
        .dataItem:hover .downBtn {
          transform: scale(1);
        }
      }
    }
  }
}
</style>
