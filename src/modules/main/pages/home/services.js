/**
 * @Home-services
 */
import { baseUrlCC, baseUrlOMS, baseUrlReward } from "@/shared/http/api";

export default {
  showUp: () => ({ method: "GET", url: "api/v1/user/show-up" }),

  showUpWatched: () => ({ method: "PATCH", url: "api/v1/user/watched/1" }),

  partnerAcceptedTotal: () => ({
    method: "POST",
    url: "api/v1/dash/totals/partners-accepted",
  }),

  orderTotals: () => ({
    method: "POST",
    url: "v2/dashboard/totals/orders",
    baseURL: baseUrlOMS,
  }),

  visitorsTotal: () => ({
    method: "POST",
    url: "v2/dashboard/totals/visitors",
    baseURL: baseUrlOMS,
  }),

  visitorsGraph: () => ({
    method: "POST",
    url: "v2/dashboard/visitors",
    baseURL: baseUrlOMS,
  }),

  commissionOpened: () => ({
    method: "POST",
    url: "api/v3/totals/commissions/open",
    baseURL: baseUrlCC,
  }),

  commissionPaid: () => ({
    method: "GET",
    url: "api/v3/totals/commissions/paid",
    baseURL: baseUrlCC,
  }),

  voucher: () => ({ method: "GET", url: "api/v1/dash/myvouchers" }),

  invites: () => ({ method: "GET", url: "api/v1/dash/inviteXofY" }),

  ecomm: () => ({ method: "GET", url: "api/v1/ecomm/show" }),

  spread: () => ({ method: "GET", url: "api/v1/dash/spread" }),

  rewardPointsReceived: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/points-received",
    baseURL: baseUrlReward,
  }),

  rewardPointsRescued: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/points-rescued",
    baseURL: baseUrlReward,
  }),

  rewardBalance: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/balance",
    baseURL: baseUrlReward,
  }),

  rewardPointsExpireSoon: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/points-expire-soon/{inNexMonths}",
    baseURL: baseUrlReward,
  }),

  rewardRanking: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/ranking",
    baseURL: baseUrlReward,
  }),

  dashPointsSummary: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/points-summary",
    baseURL: baseUrlReward,
  }),

  rewardPointsRange: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/points-per-day",
    baseURL: baseUrlReward,
  }),

  rewardLayout: () => ({
    method: "GET",
    url: "/api/v1/partner-dash/layout",
    baseURL: baseUrlReward,
  }),

  getVisitors: (data) => ({
    method: "POST",
    url: "/v2/dashboard/totals/visitors",
    data: data,
    baseURL: baseUrlOMS,
  }),

  getDocsPendingDash: () => ({
    method: "GET",
    url: "/api/v1/partner/data-check",
  }),

  getCompaniesList: () => ({
    method: "GET",
    url: "/api/v1/partner/list-parent-to-select",
    noPersist: true,
  }),

  getCompaniesRegisteredList: () => ({
    method: "GET",
    url: "/api/v1/partner/list-parent-registered",
    noPersist: true,
  }),

  getAlcadas: () => ({
    method: "GET",
    url: "/api/v1/alcadas",
  }),

  subscribePartner: () => ({
    method: "POST",
    url: "api/v1/partner/copy-partner",
  }),

  subscribeWithoutValidation: () => ({
    method: "POST",
    url: "/api/v1/partner/account-association",
  }),

  subscribeWithValidation: () => ({
    method: "POST",
    url: "/api/v1/partner/confirm-account-association",
  }),

  getAllLinks: () => ({
    method: "GET",
    url: "/api/v1/dash/all-link-stores",
    noPersist: true,
  }),

  getAllVouchers: () => ({
    method: "GET",
    url: "/api/v1/dash/myvouchers",
    noPersist: true,
  }),

  getTotalOrders: (data) => ({
    method: "POST",
    url: "/v2/dashboard/totals/orders",
    data: data,
    baseURL: baseUrlOMS,
  }),

  notAssociatedAccService: () => ({
    method: "GET",
    url: "/api/v1/partner/not-associated-account",
    noPersist: true,
  }),
};
