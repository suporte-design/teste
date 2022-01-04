/**
 Export all getters from state
*/

import {baseURL} from "@/shared/http/api";

/**
 * @param products
 * @returns {*[]|*}
 */
export const getEcomm = ({ ecomm }) => {

    let data = Object.assign({}, ecomm)

    delete data.photos
    delete data.params

    return data
}

/**
 * @param ecomm
 * @return {*}
 */
export const getPhotos = ({ ecomm }) => {
    return ecomm.photos || []
}

export const getPhotoMaxUpload = () => 9

/**
 * @param in_request
 */
export const isInRequest = ({ in_request }) => in_request

/**
 * @param search_filter
 * @returns {boolean}
 */
export const isCanAddPhoto = ({ ecomm }) =>{

    if(ecomm && ecomm.params && ecomm.params.can_add_photo){
        return ecomm.params.can_add_photo.value.toString() === '1'
    }

    return false
}

/**
 * @param state
 * @param getters
 * @param rootState
 * @return {{headers: {Authorization: string}, method: string, url: string}}
 */
export const getImageUploadConf = (state, getters, rootState) => {
    return {
        headers: {
            Authorization: `Bearer ${rootState.auth.token}`,
        },
        url: `${baseURL}/api/v1/ecomm-store/photo`,
        method: 'POST'
    }
}