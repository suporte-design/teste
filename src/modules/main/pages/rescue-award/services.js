/**
 * @me_store-services
 */
import {baseUrlReward} from "@/shared/http/api";

export default {
    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    get: () => ({ method: "GET", url: 'api/v1/points/category', baseURL: baseUrlReward }),

}