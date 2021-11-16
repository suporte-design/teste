/**
 * By exposing all services used in the module,
 * they are written by axios, responsible for the http control,
 * and are exposed to be used as metadata returning a promise
 */
export default {
    /**
     * login endpoint
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    login: () => ({ method: "POST", url: 'api/v1/auth/login' }),

    /**
     * login endpoint
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    loginSocial: () => ({ method: "GET", url: 'api/v1/auth/social/login/{slug_parent}', baseURL: 'http://localhost:8090/' }),

    /**
     * recover send email endpoint endpoint
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    sendRecoverCode: () => ({ method: "POST", url: 'api/v1/recover/send-code' }),
    /**
     * recover send email endpoint endpoint
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    changePassword: () => ({ method: "POST", url: 'api/v1/recover/change-password' }),

    /**
     * recover validate code endpoint endpoint
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    validateCode: () => ({ method: "POST", url: 'api/v1/recover/validate-code' }),

    /**
     * get user data endpoint
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    me: () => ({ method: "GET", url: 'api/v1/user/me' }),

    /**
     * get sign-up description layout
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    signUpSkeleton: () => ({ method: "GET", url: 'api/v1/signup/{slug}' }),

    /**
     * get sign-up description layout
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    testStoreSlug: () => ({ method: "GET", url: 'api/v1/signup/slug/{partnerSlug}/{newSlug}' }),

    /**
     * store a new partner and user
     *
     * @api-version 1
     *
     * @returns {{method: string, url: string}}
     */
    signUpStore: () => ({ method: "POST", url: 'api/v1/signup/create' }),

    /**
     * @return {{method: string, url: string}}
     */
    terms: () => ({ method: "GET", url: 'api/v1/terms/{partnerSlug}/{type}' }),

    /**
     * @return {{method: string, url: string}}
     */
    userTerms: () => ({ method: "GET", url: 'api/v1/terms' }),

    /**
     * @return {{method: string, url: string}}
     */
    acceptUserTerms: () => ({ method: "PATCH", url: 'api/v1/terms/' }),

    /**
     * @returns {{method: string, url: string}}
     */
    confirmYou: () => ({ method: "GET", url: 'api/v1/recover/confirm-person/{slug_parent}/{confirmation}' }),

}