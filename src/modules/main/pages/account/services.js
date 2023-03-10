import { baseUrlCC } from "@/shared/http/api";

/**
 * @sales-services
 */
export default {
  /**
   * password validation
   *
   * @api-version 1
   *
   * @returns {{method: string, url: string}}
   */
  validatePassword: () => ({
    method: "POST",
    url: "api/v1/user/validate-password",
  }),

  validatePIX: () => ({
    method: "POST",
    url: "/api/v1/starkbank/validatePix",
    baseURL: baseUrlCC,
  }),

  /**
   * update user
   *
   * @api-version 1
   *
   * @returns {{method: string, url: string}}
   */
  updateUser: () => ({ method: "POST", url: "api/v1/user" }),

  /**
   * update user
   *
   * @api-version 1
   *
   * @returns {{method: string, url: string}}
   */
  deletePhoto: () => ({ method: "POST", url: "api/v1/partner/delete-photo" }),

  /**
   * list banks
   *
   * @api-version 1
   *
   * @returns {{method: string, url: string}}
   */
  listBanks: () => ({ method: "GET", url: "api/v1/bank" }),

  /**
   * @return {{method: string, url: string}}
   */
  changePassword: () => ({
    method: "POST",
    url: "api/v1/user/change-password",
  }),

  /**
   * @return {{method: string, url: string}}
   */
  disable: () => ({ method: "DELETE", url: "api/v1/user/disable" }),

  userDocs: () => ({ method: "GET", url: "api/v1/partner-doc/list" }),
  uploadDocs: () => ({ method: "POST", url: "api/v1/partner-doc/partner-doc" }),
};
