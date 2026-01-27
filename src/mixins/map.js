import xnData from "@/mock/xining.js";
import echarts from "echarts";


export const MapMixin = {
    data() {
        return {
            geoCoordMap: [{
                    name: "大通县",

                },
                {
                    name: "湟源县",

                },
                {
                    name: "城东区",

                },
                {
                    name: "城中区",

                },
                {
                    name: "城西区",

                },
                {
                    name: "城北区",

                },
                {
                    name: "湟中区",

                },
            ],
            cityList: [{
                    name: "大通回族土族自治县",
                    id: "65A83FE1-02A3-4BA8-8BA5-D44793BDC023",
                    value: [101.5020057563, 37.1026349658],
                    selected: false,
                },
                {
                    name: "湟源县",
                    id: "CAA2FB71-D48F-4E40-AEFB-82F1CDDA354B",
                    value: [101.1628615742, 36.5886023118],
                    selected: false,
                },
                {
                    name: "城东区",
                    id: "1C1C9F5A-A6E3-4C4E-A7D3-E48C7C816676",
                    value: [101.8597482168, 36.5855775416],
                    selected: false,
                },
                {
                    name: "城中区",
                    id: "8E252628-2056-476C-B12B-D825B7975001",
                    value: [101.7025216642, 36.5328365621],
                    selected: false,
                },
                {
                    name: "城西区",
                    id: "FBAE1A55-D9CD-4A1E-86AC-B5D1E3134B2D",
                    value: [101.6822654013, 36.6345433714],
                    selected: false,
                },
                {
                    name: "城北区",
                    id: "8EE0F152-BBF2-4D87-86E5-EB5B4B73973B",
                    value: [101.7526892214, 36.6964427372],
                    selected: false,
                },
                {
                    name: "湟中区",
                    id: "4752AFB8-D3B7-41D1-9431-68578CA270CD",
                    value: [101.4082145489, 36.5005670552],
                    selected: false,
                },
            ],
        }
    },
    mounted() { this.initMap(); },
    methods: {
        initMap() {
            var map = echarts.init(document.querySelector("#map"));
            echarts.registerMap("xining", xnData);
            var option = {
                geo: {
                    top: 45,
                    zoom: 1,
                    map: "xining",
                    roam: false,
                    selectedMode: false,
                    itemStyle: {
                        // 定义样式
                        normal: {
                            areaColor: "rgba(0,0,0,0)",
                        },
                        emphasis: {
                            // 高亮状态下的样式
                            areaColor: "rgba(0, 0, 0, 0)",
                        },
                    },
                    label: {
                        normal: {
                            show: false,
                        },
                        emphasis: {
                            show: false,
                        },
                    },
                },
                series: [{
                        name: "西宁",
                        type: "map",
                        mapType: "xining",
                        selectedMode: "single",
                        data: this.cityList,
                        itemStyle: {
                            // 定义样式
                            normal: {
                                areaColor: "rgba(20,71,98,1)",
                                borderColor: "rgba(255, 255, 255, .8)",
                                borderWidth: 1.5,
                                shadowColor: "rgba(40,111,170, .5)",
                                shadowBlur: 10,
                                shadowOffsetX: 10,
                                shadowOffsetY: 10,
                            },
                            emphasis: {
                                // 高亮状态下的样式
                                areaColor: "rgba(36, 187, 255, 0.6)",
                                shadowColor: "rgba(40,111,170, 1)",
                                borderColor: "rgba(255, 255, 255, 1)",
                                shadowBlur: 10,
                                shadowOffsetX: 10,
                                shadowOffsetY: 10,
                            },
                        },
                        label: {
                            normal: {
                                show: false,
                            },
                            emphasis: {
                                show: false,
                            },
                        },
                        zlevel: 1,
                    },
                    {
                        name: "西宁市",
                        type: "effectScatter", //散点
                        coordinateSystem: "geo",
                        selectedMode: "single",
                        data: this.cityList,
                        symbolSize: 15,
                        showEffectOn: "render",
                        effectType: "ripple",
                        rippleEffect: {
                            //动画的时间
                            period: 3,
                            //动画中波纹的最大缩放比例
                            scale: 4.5,
                            //波纹的绘制方式可选 'stroke' 和 'fill'
                            brushType: "stroke",
                        },
                        hoverAnimation: true,
                        label: {
                            normal: {
                                formatter: "{b}",
                                position: "right",
                                show: true,
                            },
                        },
                        itemStyle: {
                            normal: {
                                color: "#05C3F9",
                                shadowBlur: 10,
                                shadowColor: "#05C3F9",
                            },
                        },
                        zlevel: 1,
                    },
                    // 自定义图标
                    // {
                    //   name: "图标",
                    //   type: "custom",
                    //   coordinateSystem: "geo",
                    //   data: this.geoCoordMap,
                    //   zlevel: 5,
                    //   animation: false,
                    //   label: {
                    //     normal: {
                    //       formatter: "{b}",
                    //       position: "right",
                    //       show: true,
                    //     },
                    //   },
                    //   itemStyle: {
                    //     normal: {
                    //       color: "#05C3F9",
                    //       shadowBlur: 10,
                    //       shadowColor: "#05C3F9",
                    //     },
                    //   },
                    //   renderItem: (params, api) => {
                    //     return {
                    //       type: "image",
                    //       style: {
                    //         image: require("../assets/img/map-icon.png"),
                    //         width: 17,
                    //         height: 23,
                    //         x:
                    //           api.coord([
                    //             this.geoCoordMap[params.dataIndex].value[0],
                    //             this.geoCoordMap[params.dataIndex].value[1],
                    //           ])[0] - 15,
                    //         y:
                    //           api.coord([
                    //             this.geoCoordMap[params.dataIndex].value[0],
                    //             this.geoCoordMap[params.dataIndex].value[1],
                    //           ])[1] - 35,
                    //       },
                    //     };
                    //   },
                    // },
                ],
            };

            map.on("click", (params) => {
                this.$nextTick(() => {
                    this.cityList.forEach(el => {
                        el.selected = false
                        if (params.name == el.name) {
                            el.selected = true
                        }
                    })
                    map.clear();
                    map.setOption(option);
                })
                this.$emit("mapClick", params)
            });
            map.setOption(option);
        },
    }

}