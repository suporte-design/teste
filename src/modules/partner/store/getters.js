import { each } from "lodash";

/**
 * @param token
 * @returns {boolean}
 */
export const hasPartner = ({ partner }) => partner && partner.slug;

/**
 * @param partner
 * @returns {*}
 */
export const getPartner = ({ partner }) => partner;

/**
 * @param partner
 * @param getters
 * @param rootState
 * @param rootGetter
 * @return {*}
 */
export const getPartnerParentLogo = (
  { partner },
  getters,
  rootState,
  rootGetter
) => {
  function isValidImageURL(str) {
    if (typeof str !== "string") return false;
    return !!str.match(/\w+\.(jpg|jpeg|gif|png|tiff|bmp)$/gi);
  }

  let url = partner.logo_foto_link || partner.logo || partner.logo_foto;

  if (isValidImageURL(url)) {
    return url;
  } else {
    return rootGetter["assents/logo"];
  }
};

/**
 * @param partner
 * @returns {*}
 */
export const getPartnerSlug = ({ partner }) => partner.slug;

/**
 * @param partner
 * @returns {*}
 */
export const isFlipnetCompany = ({ partner }) => partner.slug == "flipnet";

/**               
 * @return {string}
 */
export const getPartnerSuffixParam = () => {
  return "parceiro";
};

/**
 * @param state
 * @param getters
 * @param rootState
 * @param rootGetter
 * @returns {*[]}
 */
export const getStoreLinks = (state, getters, rootState, rootGetter) => {
  const __get = (name) =>
    state.parameters[name] && state.parameters[name].value
      ? typeof state.parameters[name].value === "string"
        ? [state.parameters[name].value]
        : state.parameters[name].value
      : [];

  if (rootGetter["auth/userSlug"] && rootGetter["auth/userSlug"].length) {
    let links =
      __get("link_appsflyer_partner").length > 0
        ? [...__get("link_appsflyer_partner")]
        : [...__get("link_store")];

    const partner_slug = rootGetter["auth/userSlug"];

    let link_store_default = links.map((link) => {
        const concat = (s) => (s ? s + partner_slug : "no-url-on-parameter/");

        return typeof link === "string"
          ? concat(link)
          : { ...link, content: concat(link.content) };
      }),
      links_store_analyze = []; // If the link store parameter contains the {partner slug} parameter, this variable will be returned with the formatting

    link_store_default.forEach((link) => {
      if (link.includes("{slug_parceiro}"))
        links_store_analyze.push(
          link
            .substring(0, link.length - partner_slug.length)
            .replace(/{slug_parceiro}/g, partner_slug)
        );
    });

    return links_store_analyze.length
      ? links_store_analyze
      : link_store_default;
  } else return [];
};

/**
 * @param state
 * @param getters
 * @returns {*}
 */
export const getStoreLink = (state, getters) => getters.getStoreLinks[0];

/**
 * export getter to skeleton sign up params
 *
 * @param parameters
 * @return {number}
 */
export const getSlugIsReadyOnly = ({ parameters }) => {
  let status = false;
  if (parameters) {
    each(parameters, (p) => {
      if (p.var === "slug_readonly") {
        status = p.value.toString() === "true";
      }
    });
  }
  return status;
};

export const getPartnerBonusInviteHelp = ({ parameters }) => {
  let desc = "";
  if (parameters) {
    each(parameters, (p) => {
      if (p.var === "bonus_invite_help") {
        desc = p.value;
      }
    });
  }
  return desc;
};

export const getPartnerVoucherHelp = ({ parameters }) => {
  let desc = "";
  if (parameters) {
    each(parameters, (p) => {
      if (p.var === "voucher_helper") {
        desc = p.value;
      }
    });
  }
  return desc;
};

export const getParamsProductHelp = ({ parameters }) => {
  let desc = "";
  if (parameters) {
    each(parameters, (p) => {
      if (p.var === "product_help") {
        desc = p.value;
      }
    });
  }
  return desc;
};

export const getCustomerService = ({ customer_service }) =>
  customer_service || {};
