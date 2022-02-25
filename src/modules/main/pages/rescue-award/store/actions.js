import services from '@/shared/http'
import * as types from './mutation-types'

/**
 * set reward info action
 *
 * @param commit
 * @param payload
 */
export const setRewardInfo = ({ commit }, payload) => {
    commit(types.SET_REWARD_INFO, payload)
}
/**
 * set reward closed action
 *
 * @param commit
 * @param payload
 */
export const setClosedRewards = ({ commit }, payload) => {
    commit(types.SET_CLOSED_REWARDS, payload)
}

/**
 * set reward opened action
 *
 * @param commit
 * @param payload
 */
export const setOpenedRewards = ({ commit }, payload) => {
    commit(types.SET_OPENED_REWARDS, payload)
}

/**
 * set reward action on request
 *
 * @param commit
 * @param in_request
 */
export const setInRequest = ({ commit }, in_request) => {
    commit(types.SET_IN_REQUEST, in_request)
}
/**
 * set reward action on request
 *
 * @param commit
 * @param in_request
 */
export const setTradeInRequest = ({ commit }, in_request) => {
    commit(types.SET_TRADE_IN_REQUEST, in_request)
}

/**
 * action to fetch reward
 *
 * @param dispatch
 * @returns {*}
 */
export const fetchReward = ({ dispatch }) => {
    return new Promise( (resolve, reject) => {
        dispatch('setInRequest', true)
        services.rescue_award.getRewardInfo().then( async (resources) => {
            dispatch('setRewardInfo', resources)
            await dispatch('fetchRewardsOpened')
            resolve()
        }).catch( (error) => reject(error) )
            .finally( () => dispatch('setInRequest', false) )
    })
}

/**
 * action to fetch reward
 *
 * @param dispatch
 * @returns {*}
 */
export const fetchRewardsClosed = ({ dispatch }) => {
    return new Promise( (resolve, reject) => {
        dispatch('setInRequest', true)
        services.rescue_award.rewardsClosed().then( (resources) => {
            dispatch('setClosedRewards', resources)
            resolve()
        }).catch( (error) => reject(error) )
            .finally( () => dispatch('setInRequest', false) )
    })
}

/**
 * action to fetch reward
 *
 * @param dispatch
 * @returns {*}
 */
export const fetchRewardsOpened = ({ dispatch }) => {
    return new Promise( (resolve, reject) => {
        services.rescue_award.rewardsOpened().then( (resources) => {
            dispatch('setOpenedRewards', resources)
            resolve()
        }).catch( (error) => reject(error) )
    })
}

/**
 * action to fetch reward
 *
 * @param dispatch
 * @param payload
 * @returns {*}
 */
export const rescueReward = ({dispatch}, payload) => {
    return new Promise( (resolve, reject) => {
        dispatch('setTradeInRequest', true)
        services.rescue_award.rescueReward(payload).then( () => {
            dispatch('fetchReward')
            resolve()
        }).catch( (error) => reject(error) )
            .finally( () => dispatch('setTradeInRequest', false) )
    })
}
/**
 * action to fetch reward more items
 *
 * @param dispatch
 * @param payload
 * @returns {*}
 */
export const fetchRewardOptionItems = ({dispatch}, payload) => {
    return new Promise( (resolve, reject) => {
        let query = payload.search ?{ search: payload.search }: {},
            bindUrl = { option_id: payload.option_id };
        query.page = payload.page || 1
        services.rescue_award.rewardMoreItems(query, bindUrl).then( (response) => {
            resolve(response)
        }).catch( (error) => reject(error) )
    })
}