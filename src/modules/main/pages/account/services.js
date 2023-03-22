import { baseUrlCC, baseUrlAdmin } from "@/shared/http/api";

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

  docTypes: () => ({ method: "GET", url: "api/v1/partner-doc-type/list" }),

  uploadDocs: () => ({ method: "POST", url: "api/v1/partner-doc" }),

  /**
   * route used to destroy a ecomm photo
   *
   * @return {{method: string, url: string}}
   */
  params: () => ({
    method: "GET",
    url: "api/v1/parameters/byKeys",
    baseURL: baseUrlAdmin,
  }),
};
