import axios from "axios";

let baseURL = "//api.302.ai"

const instance = axios.create({
    baseURL,
    headers: {
        Authorization: "Bearer sk-i0lkLndzDkSWyWB1AO75rxbqZJvhVaDxOBGbj0mjcsWpDfOj",
        // Authorization: "Bearer sk-PdatKcjdT5UJiLo00LYWRjbzGxspWJC1lKWJJRTeUBxqQ5pu",
    },
});

instance.interceptors.request.use(
    config => { 
        if (config.method  ==  'get')  {
            config.paramsSerializer = function(params)  {        
                return  qs.stringify(params, {  arrayFormat:   'repeat'  })      
            }
        }
        // let _userInfo = JSON.parse(localStorage.getItem("userInfo"))
        // if (_userInfo) {
        //     config.headers.Authorization = 'Bearer ' + _userInfo.AuthUserGuid
        // }
        return config
    },
    error => {

        return Promise.reject(error)
    }
)


// 创建响应拦截
instance.interceptors.response.use(
    response => {
        return response;
    },
    (error) => {
        return Promise.reject(error.response)
    }
);

export default instance;
