import Vue from 'vue';
import App from './App.vue';
import dataV from '@jiaminghi/data-view';
Vue.use(dataV);

import vViewer from 'v-viewer';
import 'viewerjs/dist/viewer.css';
// 注册 v-viewer 插件
Vue.use(vViewer);

import router from './router';
import '@/assets/css/base.css'
import '@/assets/css/common.css'
import '@/assets/fonts/font.css'
import '@/utils/flexible'

import VScaleScreen from 'v-scale-screen'
Vue.use(VScaleScreen)

import videojs from "video.js";
import "video.js/dist/video-js.css";
Vue.prototype.$video = videojs;

import dsBridge from "dsbridge";
Vue.prototype.$dsBridge = dsBridge;

import Antd from "ant-design-vue";
import 'ant-design-vue/dist/antd.css';
Vue.use(Antd);

// Using ES6 import syntax
import 'highlight.js/styles/atom-one-dark.css';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import java from 'highlight.js/lib/languages/java';
import python from 'highlight.js/lib/languages/python';
import css from 'highlight.js/lib/languages/css';
import xml from 'highlight.js/lib/languages/xml';
import json from 'highlight.js/lib/languages/json';
// Then register the languages you need
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('java', java);
hljs.registerLanguage('python', python);
hljs.registerLanguage('css', css);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('json', json);
Vue.prototype.$hljs = hljs;

Vue.config.productionTip = false

new Vue({
    router,
    render: h => h(App),
}).$mount('#app')
