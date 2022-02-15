import {each} from "lodash";

/**
 * @param token
 * @returns {boolean}
 */
export const hasPartner = ({ partner }) => partner && partner.slug

/**
 * @param partner
 * @returns {*}
 */
export const getPartner = ({ partner }) => partner

/**
 * @param partner
 * @param getters
 * @param rootState
 * @param rootGetter
 * @return {*}
 */
export const getPartnerParentLogo = ({ partner }, getters, rootState, rootGetter) => {

    function isValidImageURL(str){
        if ( typeof str !== 'string' ) return false;
        return !!str.match(/\w+\.(jpg|jpeg|gif|png|tiff|bmp)$/gi);
    }

    let url = partner.logo_foto_link || partner.logo || partner.logo_foto

    if(isValidImageURL(url)){
        return url
    } else {
        return rootGetter["assents/logo"]
    }
}

/**
 * @param partner
 * @returns {*}
 */
export const getPartnerSlug = ({ partner }) => partner.slug

/**
 * @return {string}
 */
export const getPartnerSuffixParam = () => {
    return 'parceiro'
}

/**
 * @param state
 * @param getters
 * @param rootState
 * @param rootGetter
 * @returns {*[]}
 */
export const getStoreLinks = (state, getters, rootState, rootGetter) => {
/*    let url = new URL(state.parameters.link_store.value)
    url.searchParams.append(getters.getPartnerSuffixParam, getters.getPartnerSlug)
    url.searchParams.set(getters.getPartnerSuffixParam, getters.getPartnerSlug)

    return url.toString()*/
    const __get = (name) => {
        if(state.parameters[name] && state.parameters[name].value ){
            return typeof state.parameters[name].value === 'string'
                ? [state.parameters[name].value]
                :  state.parameters[name].value
        }
        return []
    }
    
    if(rootGetter["auth/userSlug"] && rootGetter["auth/userSlug"].length){        
        let links = __get('link_appsflyer_partner').length > 0 ? [...__get('link_appsflyer_partner')] :  [...__get('link_store')]
        return links.map( (link) => {
            const concat = (s) => s ? s+rootGetter["auth/userSlug"] : 'no-url-on-parameter/'
            if(typeof link === 'string'){
                return concat(link)
            } else{
                return {...link, content: concat(link.content) }            }
        })
    } else {
        return []
    }

}

/**
 * @param state
 * @param getters
 * @returns {*}
 */
export const getStoreLink = (state, getters) => {
    return getters.getStoreLinks[0]
}

/**
 * export getter to skeleton sign up params
 *
 * @param parameters
 * @return {number}
 */
export const getSlugIsReadyOnly = ({ parameters }) => {
    let status = false
    if(parameters){
        each( parameters, (p) =>  {
            if(p.var === 'slug_readonly'){
                status = p.value.toString() === 'true'
            }
        })
    }
    return status
}

export const getPartnerBonusInviteHelp = ({ parameters }) => {
    let desc = ""
    if(parameters){
        each( parameters, (p) =>  {
            if(p.var === 'bonus_invite_help'){
                desc = p.value
            }
        })
    }
    return desc

}

export const getPartnerVoucherHelp = ({ parameters }) => {
    let desc = ""
    if(parameters){
        each( parameters, (p) =>  {
            if(p.var === 'voucher_helper'){
                desc = p.value
            }
        })
    }
    return desc

}


export const getParamsProductHelp = ({ parameters }) => {
    let desc = ""
    if(parameters){
        each( parameters, (p) =>  {
            if(p.var === 'product_help'){
                desc = p.value
            }
        })
    }
    return desc

}

