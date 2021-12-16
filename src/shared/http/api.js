import axios from "axios";
import store from '@/store'

const isDevelopment = process.env.NODE_ENV === 'development',
    /**
     * base domain from api host
     * @type {string}
     */
    BASE_HOST       = isDevelopment ? 'https://api.flip.net.br' : 'https://api.flip.net.br',
    /**
     * base url from admin api
     * @type {string}
     */
    //baseUrlAdmin    = isDevelopment ? `${BASE_HOST}/new-flip`:`${BASE_HOST}/new-flip`,
    baseUrlAdmin    = 'http://localhost:8090',
    /**
     * base url from oms api
     * @type {string}
     */
    baseUrlOMS      = isDevelopment ? `${BASE_HOST}/oms`:`${BASE_HOST}/oms`,
    /**
     * base url from cc api
     * @type {string}
     */
    baseUrlCC       = isDevelopment ? `${BASE_HOST}/cc`:`${BASE_HOST}/cc`,
    /**
     * base url from default
     * @type {string}
     */
    baseURL         = baseUrlAdmin || BASE_HOST

/**
 * create api resource
 *
 * @type {AxiosInstance}
 */
const api = axios.create({
    baseURL: baseURL,
})

api.interceptors.response.use(function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data

    return response.data;
}, function (error) {

    if(error.response.status === 401){
        store.dispatch('auth/signOutAction')
            .then( () => window.location.reload() )
    }

    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error.response.data);
});

export { baseURL, baseUrlAdmin, baseUrlOMS, baseUrlCC }

export default api