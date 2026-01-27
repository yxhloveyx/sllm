const path = require('path')

module.exports = {
    // 基本路径
    publicPath: process.env.VUE_APP_PublicPath,   // 命令控制路径
    // outputDir: 'dist',
    assetsDir: 'static',
    // eslint-loader 是否在保存的时候检查
    lintOnSave: false,

    pwa: {},
    // webpack-dev-server 相关配置
    devServer: {
        open: false,
        https: false,
        hot: true,
        overlay: true,
        proxy: {
            '/api': {
                // target: 'http://110.185.172.140:7202', //梁明川本地
                // target: 'http://localhost:21022'
                // target: 'http://192.168.99.175:7126'
                // target: 'http://192.168.20.214:20001', // 强哥本地
                // target: 'http://192.168.99.174:8555', // 旧 公司测试环境地址
                // target: 'http://192.168.20.66:8081', // 唐本地地址
                // target: 'http://110.185.172.140:7149', // 公司测试环境地址
                target: 'https://www.xndjw.gov.cn', //线上环境
                changeOrigin: true,
            },
            '/file': {
                target: 'http://110.185.172.140:7149/upload', // 公司测试环境地址
                // target: 'http://192.168.100.131:7017',
                // target: 'http://ypt.cdlhyj.com/upload', //线上环境
                changeOrigin: true,
            },
        }, // 设置代理
    },
    // 第三方插件配置
    pluginOptions: {
        // ...
    },
}
