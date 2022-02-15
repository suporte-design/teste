/**
 Export all getters from state
 */

export const getTotalPointWidget = ({ reward_info }) => {
    if(reward_info && reward_info.money){
        return reward_info.money.amount
    }
    return 0
}


export const hasPointToRescue = (state, {getTotalPointWidget}) => {
    return getTotalPointWidget > 0
}

export const getConversionWidget = ({ reward_info }) => {
    if(reward_info && reward_info.money){
        return reward_info.money.money_conversion
    }

    return 0
}

export const getBonusWidget = ({ reward_info }) => {
    if(reward_info && reward_info.money){
        return reward_info.money.value
    }
    return 0
}

export const isInRequest = ({ in_request }) => {
    return in_request
}
export const tradeInRequest = ({ trade_on_request }) => {
    return trade_on_request
}

export const getRewardInfo = ({ reward_info }) => {
    return reward_info
}
export const getRewardClosed = ({ rewards_closed }) => {
    return rewards_closed || []
}
export const getRewardOpened = ({ rewards_opened }) => {
    return rewards_opened || []
}