import Vue from 'vue'
import VueRouter from 'vue-router'

// 解决ElementUI导航栏中的vue-router在3.0版本以上重复点菜单报错问题
const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
    return originalPush.call(this, location).catch(err => err)
}


Vue.use(VueRouter)

const routes = [{
        path: '/',
        redirect: process.env.VUE_APP_SCREEN === 'normal' ? '/login' : '/login' //重定向地址
    },
    {
        path: '/index',
        name: 'index',
        component: () =>
            import ('../views/index.vue'),

    },
    {
      path: '/login',
      name: 'login',
      component: () =>
        import ('../views/login.vue'),

    },
    {
      path: '/chat',
      name: 'chat',
      component: () =>
        import ('../views/chat.vue'),

    },
    {
      path: '/chatNew',
      name: 'chatNew',
      component: () =>
        import ('../views/chatNew.vue'),

    },
    {
      path: '/draw',
      name: 'draw',
      component: () =>
        import ('../views/draw.vue'),

    },
    {
      path: '/radio',
      name: 'radio',
      component: () =>
        import ('../views/radio.vue'),

    },
    {
      path: '/audioRecorder',
      name: 'audioRecorder',
      component: () =>
        import ('../views/audioRecorder.vue'),

    },
    {
      path: '/video',
      name: 'video',
      component: () =>
        import ('../views/video.vue'),

    },
    {
      path: '/demo',
      name: 'demo',
      component: () =>
        import ('../views/demo.vue'),

    }
]



const router = new VueRouter({
    routes
})
export default router
