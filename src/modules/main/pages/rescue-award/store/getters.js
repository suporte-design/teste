/**
 Export all getters from state
 */

export const getTotalPointWidget = ({ reward_info }) => {
    if (reward_info && reward_info.total_points) {
        console.log(reward_info.total_points)

        return reward_info.total_points
    }
    return 0
}


export const hasPointToRescue = (state, { getTotalPointWidget }) => {
    return getTotalPointWidget > 0
}

export const getConversionWidget = ({ reward_info }) => {
    if (reward_info && reward_info.default_conversion_string) {
        return reward_info.default_conversion_string
    }

    return '---'
}

export const getBonusWidget = ({ reward_info }) => {
    if (reward_info && reward_info.bonificacao) {
        return reward_info.bonificacao
    }
    return 0
}

export const isInRequest = ({ in_request }) => {
    return in_request
}
export const tradeInRequest = ({ trade_on_request }) => {
    return trade_on_request
}
export const getAllRewards = ({ all_rewards }) => {
    return all_rewards.data || []
}
export const getRewardsTotalPages = ({ all_rewards }) => {
    return all_rewards.meta
}
export const getRewardOptions = ({ reward_info }) => {
    return reward_info.options || []
}
export const getRewardClosed = ({ rewards_closed }) => {
    return rewards_closed || []
}
export const getRewardsStatuses = ({ rewards_statuses }) => {
    let status = [{
        label: "Sem filtro",
        value: '',
    }]
    rewards_statuses.forEach(element => {
        status.push({
            label: element.description,
            value: element.type,
        })
    });

    return status || []
}
export const getRewardOpened = ({ rewards_opened }) => {
    return rewards_opened || []
}
export const getLastRewardOpened = ({ last_rewards_opened }) => {
    return last_rewards_opened || []
}
export const getGiftCards = ({ gift_cards }) => {
    return gift_cards || []
}
export const getGiftCardSuppliers = ({ gift_card_suppliers }) => {
    return gift_card_suppliers || []
}
export const getGiftCardCategories = ({ gift_card_categories }) => {
    return gift_card_categories || []
}
export const getGiftCardDepartments = ({ gift_card_departments }) => {
    return gift_card_departments || []
}