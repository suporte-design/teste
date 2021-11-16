/**
 * @Home-services
 */
import {baseUrlCC, baseUrlOMS} from "@/shared/http/api";

export default {

    /**
     * get show up
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    showUp: () => ({ method: "GET", url: 'api/v1/user/show-up' }),

    /**
     * show up watched
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    showUpWatched: () => ({ method: "PATCH", url: 'api/v1/user/watched/1' }),

    /**
     * get partner accepted
     *
     * @return {{method: string, url: string}}
     */
    partnerAcceptedTotal: () => ({ method: "POST", url: 'api/v1/dash/totals/partners-accepted', }),

    /**
     * get order totals
     *
     * @return {{method: string, url: string}}
     */
    orderTotals: () => ({ method: "POST", url: 'v2/dashboard/totals/orders', baseURL: baseUrlOMS, }),

    /**
     * get total of visitors
     *
     * @return {{method: string, url: string}}
     */
    visitorsTotal: () => ({ method: "POST", url: 'v2/dashboard/totals/visitors', baseURL: baseUrlOMS, }),

    /**
     * get visitors to graph
     *
     * @return {{method: string, url: string}}
     */
    visitorsGraph: () => ({ method: "POST", url: 'v2/dashboard/visitors', baseURL: baseUrlOMS, }),

    /**
     * opened commission totals
     * @return {{method: string, url: string}}
     */
    commissionOpened: () => ({ method: "POST", url: 'api/v3/totals/commissions/open', baseURL: baseUrlCC,  }),

    /**
     * @return {{method: string, url: string}}
     */
    commissionPaid: () => ({ method: "GET", url: 'api/v3/totals/commissions/paid', baseURL: baseUrlCC, }),

    /**
     * get voucher
     *
     * @return {{method: string, url: string}}
     */
    voucher: () => ({ method: "GET", url: 'api/v1/dash/myvoucher', }),

    /**
     * get invites
     * @return {{method: string, url: string}}
     */
    invites: () => ({ method: "GET", url: 'api/v1/dash/inviteXofY', }),

    /**
     *
     * @return {{method: string, url: string}}
     */
    ecomm: () => ({ method: "GET", url: 'api/v1/ecomm/show', }),

    /**
     * get spread links
     *
     * @return {{method: string, url: string}}
     */
    spread: () => ({ method: "GET", url: 'api/v1/dash/spread', }),

}