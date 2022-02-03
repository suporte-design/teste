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
    getCategories: () => ({ method: "GET", url: 'api/v1/categories', baseURL: baseUrlReward }),
    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    getPoints: () => ({ method: "GET", url: 'api/v1/points', baseURL: baseUrlReward }),

    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    getTotalPoint: () => ({ method: "GET", url: 'api/v1/points/total', baseURL: baseUrlReward }),

    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    getFaqQuestions: () => ({ method: "GET", url: 'api/v1/infos/get-more-points', baseURL: baseUrlReward }),

}