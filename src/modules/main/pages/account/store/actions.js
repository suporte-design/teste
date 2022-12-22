import services from '@/shared/http'
import * as auth_types from '@/modules/auth/store/mutation-types.js'
import * as types from './mutation-types'

const SET_USER = 'auth/' + auth_types.SET_USER

/**
 * update user email
 *
 * @param commit
 * @param rootState
 * @param email
 */
export const updateUserEmailAction = ({ commit, rootState }, { email }) => {
    return new Promise((resolve, reject) => {
        services.account.updateUser({ email }).then(() => {
            commit(SET_USER, Object.assign(rootState.auth.user, { email: email }), { root: true })
            resolve()
        }).catch(() => reject())
    })
}

/**
 * update email
 *
 * @param commit
 * @param rootState
 * @param email
 */
export const updateEmailAction = ({ dispatch }, { email }) => {
    return Promise.all(
        [dispatch('updateUserEmailAction', { email })],
        [dispatch('partner/updatePartnerEmail', { email }, { root: true })]
    )
}

/**
 * @param getters
 * @param rootState
 * @param commit
 * @param payload
 * @returns {*}
 */
export const updateUserPartnerAction = ({ getters, rootState, commit }, payload) => {
    return new Promise((resolve, reject) => {
        services.partner.updatePartner(payload).then(() => {
            let user = Object.assign(rootState.auth.user, {
                partner: Object.assign(getters.getPartnerAccount, payload)
            })
            commit(SET_USER, user, { root: true })
            resolve()
        }).catch((errors) => reject(errors))
    })
}
/**
 * @param getters
 * @param rootState
 * @param commit
 * @param payload
 * @returns {*}
 */
export const deleteUserPartnerAction = ({ getters, rootState, commit }, payload) => {
    return new Promise((resolve, reject) => {
        services.partner.updatePartner(payload).then(() => {
            let user = Object.assign(rootState.auth.user, {
                partner: Object.assign(getters.getPartnerAccount, payload)
            })
            payload.each((model) => {
                if (user.partner[model]) {
                    delete user.partner[model]
                }
            })
            commit(SET_USER, user, { root: true })
            resolve()
        }).catch((errors) => reject(errors))
    })
}

/**
 * @param dispatch
 * @param payload
 * @return {*}
 */
export const updateUserPartnerBank = ({ dispatch }, payload) => {
    return dispatch("updateUserPartnerAction", { bank_account: payload, pix_account: null })
}

/**
 * @param dispatch
 * @param payload
 * @return {*}
 */
export const updateUserPartnerPix = ({ dispatch }, payload) => {
    return dispatch("updateUserPartnerAction", { pix_account: payload, bank_account: null })
}

/**
 * @param getters
 * @param rootState
 * @param commit
 * @param payload
 * @returns {*}
 */
export const updatePartnerNetworksAction = ({ getters, rootState, commit }, payload) => {
    return new Promise((resolve, reject) => {
        let networks = []
        Object.keys(payload).forEach((network) => {
            let data = { network: network, content: payload[network] }
            Object.values(getters.getPartnerAccount.social_networks).forEach(nt => {
                if (nt.network === network) {
                    data = Object.assign(nt, data)
                }
            })
            networks.push(data)
        })

        services.partner.updatePartner({ social_networks: networks }).then(() => {
            let user = Object.assign(rootState.auth.user, {
                partner: Object.assign(getters.getPartnerAccount, { social_networks: { ...networks } })
            })
            commit(SET_USER, user, { root: true })
            resolve()
        }).catch(() => reject())
    })
}

export const setBanksListAction = ({ commit }, banks) => {
    return commit(types.SET_BANKS, banks)
}

/**
 * fetch banks list sync function
 *
 * @param dispatch
 */
export const fetchBanksListAction = async ({ dispatch }) => {
    await services.account.listBanks().then((resource) => {
        dispatch('setBanksListAction', resource)
    })
}

/**
 * @param commit
 * @param value
 */
export const setBankFilterKey = ({ commit }, value) => {
    commit(types.SET_BANK_FILTER, value)
}

/**
 * @param ctx
 * @param payload
 * @return {*}
 */
export const changePassword = (ctx, payload) => {
    return services.account.changePassword(payload);
}

export const removeAccountPhoto = async ({ dispatch, rootState }) => {
    await services.account.deletePhoto().then(() => {
        let resource = Object.assign({}, rootState.auth.user)
        resource.partner.logo_foto = null

        dispatch('auth/setUserAction', resource, { root: true })
    })
}
export const disableAccount = async ({ dispatch }) => {
    await services.account.disable().then(async (resource) => {
        await dispatch('auth/signOutAction', resource, { root: true })
    })
}


export const setUserDocuments = ({ commit }, value) => {
    commit(types.SET_DOCUMENTS, value)
}


export const fetchUserDocs = ({ dispatch},payload) => {
    return new Promise((resolve, reject) => {
      services.account
        .userDocs(payload)
        .then((payload) => {
            console.log('aqui',payload)
          dispatch("setUserDocuments", payload);
          resolve();
        })
        .catch((error) => {
            console.log('error')
            reject(error)});
    });
  };
