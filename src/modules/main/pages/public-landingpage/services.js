import { baseURL } from "@/shared/http/api";

export default {
  /**
   * @returns {{method: string, url: string}}
   */
  getInfluProducts: () => ({
    method: "GET",
    url: "/api/v1/t2/products/queryProdCat/{slug}",
    baseURL: baseURL,
  }),
};
