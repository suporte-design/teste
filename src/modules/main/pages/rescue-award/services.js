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
    getRewardInfo: () => ({ method: "GET", url: 'api/v1/rewards/page-layout', baseURL: baseUrlReward }),

    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    rescueReward:  () => ({ method: "POST", url: 'api/v1/rewards/trade-points', baseURL: baseUrlReward }),

    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    rewardsClosed:  () => ({ method: "GET", url: 'api/v1/rewards/closed', baseURL: baseUrlReward }),

    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    rewardsOpened:  () => ({ method: "GET", url: 'api/v1/rewards/opened', baseURL: baseUrlReward }),

    /**
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    rewardMoreItems:  () => ({ method: "GET", url: '/api/v1/rewards/page-layout-more/{option_id}', baseURL: baseUrlReward }),

}