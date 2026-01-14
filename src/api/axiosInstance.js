
import axios from "axios";
import { mainUrl } from "./api";

const axiosInstance = axios.create({
    baseURL:mainUrl,
    headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
    async function (config) {
       const token = localStorage.getItem('token') || sessionStorage.getItem('token');
       if(token){
        config.headers['x-access-token']= token;
       }
       return config;
    },
    function (err){
        return Promise.reject(err)
    }
)

export default axiosInstance;