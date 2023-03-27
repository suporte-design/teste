import { baseUrlCC, baseUrlAdmin } from "@/shared/http/api";

/**
 * @account-services
 */
export default {
  validatePassword: () => ({
    method: "POST",
    url: "api/v1/user/validate-password",
  }),

  validatePIX: () => ({
    method: "POST",
    url: "/api/v1/starkbank/validatePix",
    baseURL: baseUrlCC,
  }),

  updateUser: () => ({ method: "POST", url: "api/v1/user" }),

  deletePhoto: () => ({ method: "POST", url: "api/v1/partner/delete-photo" }),

  listBanks: () => ({ method: "GET", url: "api/v1/bank" }),

  changePassword: () => ({
    method: "POST",
    url: "api/v1/user/change-password",
  }),

  disable: () => ({ method: "DELETE", url: "api/v1/user/disable" }),

  userDocs: () => ({
    method: "GET",
    url: "api/v1/partner-doc/list",
    noPersist: true,
  }),

  docTypes: () => ({ method: "GET", url: "api/v1/partner-doc-type/list" }),

  uploadDocs: () => ({ method: "POST", url: "api/v1/partner-doc" }),

  params: () => ({
    method: "GET",
    url: "api/v1/parameters/byKeys",
    baseURL: baseUrlAdmin,
  }),
};
