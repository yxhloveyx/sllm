import instance from "@/utils/request";

//正试站  /WisdomXNBuildingServices 
//测试站  /WisdomXNBuildingServicesTwo
let pre = ''
switch (process.env.NODE_ENV) {
    case 'development':
        pre = '';
        break;
    case 'production':
        pre = '';
}

// 问答数据
export function postChat(data) {
    return instance({
        url: `/v1/chat/completions`,
        method: "post",
        data,
    });
}
// 生成图片
export function postPicture(data) {
    return instance({
        url: `/302/submit/stable-diffusion-3-v2`,
        method: "post",
        data,
    });
}
// 生成视频
export function postVideo(data) {
    return instance({
        url: `/runway/submit`,
        method: "post",
        data,
    });
}
// 获取视频任务
export function getVideo(data) {
    return instance({
        url: `/runway/task/${data.id}/fetch`,
        method: "get",
        data,
    });
}
// 生成音乐
export function postRadio(data) {
    return instance({
        url: `/302/submit/stable-audio`,
        method: "post",
        data,
    });
}
// AI翻译
export function postDeepL(data) {
    return instance({
        url: `/deepl/v2/translate`,
        method: "post",
        data,
    });
}
