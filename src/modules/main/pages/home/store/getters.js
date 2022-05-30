/**
 Export all getters from state
*/

const MAP_SERIES = (series) => {

    if (series.length === 0) {
        series.push(0)
    }

    if (series.length === 1) {
        series.push(0)
    }

    return series.map((v, i) => ({ x: i, y: parseFloat(v) }))
}

/**
 * 
 * @param {*} param0 
 * @returns 
 */
export const getVoucher = ({ voucher }) => voucher


/**
 * 
 * @param {*} param0 
 * @returns 
 */
export const getInvites = ({ invites }) => invites


/**
 * @param show_up
 * @return {{}}
 */
export const getShowUp = ({ show_up }) => show_up


/**
 * @param reward_ranking
 * @return {{}}
 */
export const getRewardRanking = ({ reward_ranking }) => {
    return (reward_ranking || [])
}

/**
 * @param layout
 * @return {{}}
 */
export const getDashboardMode = ({ layout }) => {
    return layout.mode || 'commission'
}

/**
 * @param show_up_watched
 * @return {boolean}
 */
export const isShowUpWatched = ({ show_up_watched }) => {
    return !!show_up_watched
}


/**
 * @param order_totals
 * @param on_request
 * @return {null|{series, value}}
 */
export const getTotalOrderQuantity = ({ order_totals, on_request }) => {

    let value = 0,
        details = { current: 0, past: 0, percent: 0 },
        series = MAP_SERIES([]),
        feeling = 'Z'

    if (order_totals) {
        let past = order_totals.range.past.data[0].quantity,
            current = order_totals.range.current.data[0].quantity,
            percent = ((current - past) / (current || 1)) * 100
        details.current = current
        details.percent = percent
        details.past = past
        feeling = order_totals.feeling
        value = order_totals.value.quantity
        series = MAP_SERIES(order_totals.series[0].quantity)

    }

    return {
        on_request: on_request,
        title: 'dashboard.order_quantity',
        link: '/sales',
        tooltip_message: '',
        icon: 'dashboard.icons.order_quantity',
        value: value,
        series: series,
        details: details,
        feeling: feeling,
        type: 'number'

    }
}


/**
 * @param state
 * @return {null|{series, value}}
 */
export const rewardWidgets = (state) => {

    let conf = {
        on_request: state.on_request,
        tooltip_message: '',
        series: [{ x: 0, y: 0 }],
        details: {
            current: 0,
            past: 0,
            percent: 0,
        },
        feeling: 'Z',

    }

    let data = [
        {
            ...conf,
            title: 'dashboard.reward_points_received',
            icon: 'available.png',
            value: state.reward_points_received || 0,
            type: 'number',
            tooltip_message: 'dashboard.tooltip_message.reward_points_received',
        },
        {
            ...conf,
            title: 'dashboard.reward_points_rescue',
            icon: 'rescued.png',
            value: state.reward_points_rescue || 0,
            type: 'number',
            link: 'my-points/awards/all',
            tooltip_message: 'dashboard.tooltip_message.reward_points_rescue',
        },
        {
            ...conf,
            title: 'dashboard.reward_points_expired',
            icon: 'expired.png',
            value: state.reward_points_expired || 0,
            type: 'number',
            sub_label: '(nos próximos 3 meses)',
            tooltip_message: 'dashboard.tooltip_message.reward_points_expired',
        },
        {
            ...conf,
            title: 'dashboard.reward_points_balance',
            icon: 'total.png',
            value: state.reward_points_balance || 0,
            type: 'number',
            link: 'my-points/extracts',
            tooltip_message: 'dashboard.tooltip_message.reward_points_balance',
        },
    ]

    if (state.reward_points_expired === 0) {
        data.splice(2, 1)
    }
    return data
}


/**
 * @param order_totals
 * @param on_request
 * @return {null|{series, value}}
 */
export const getTotalOrderSum = ({ order_totals, on_request }) => {

    let value = 0,
        details = { current: 0, past: 0, percent: 0 },
        series = MAP_SERIES([]),
        feeling = 'Z'

    if (order_totals) {
        let past = parseFloat(order_totals.range.past.data[1].sum_order),
            current = parseFloat(order_totals.range.current.data[1].sum_order),
            percent = ((current - past) / (current || 1)) * 100
        details.current = current
        details.past = past
        details.percent = percent
        feeling = order_totals.feeling
        value = parseFloat(order_totals.value.sum_order)
        series = MAP_SERIES(order_totals.series[0].sum_order)
    }

    return {
        on_request: on_request,
        title: 'dashboard.order_sum',
        link: '/sales',
        tooltip_message: '',
        value: value,
        series: series,
        details: details,
        feeling: feeling,
        type: 'money'
    }
}


/**
 * @param commission_opened
 * @param on_request
 * @return {null|{series, value}}
 */
export const getTotalCommissionOpened = ({ commission_opened, on_request }) => {

    let value = 0,
        details = { current: 0, past: 0, percent: 0 },
        series = MAP_SERIES([]),
        feeling = 'Z'

    if (commission_opened) {
        let past = parseFloat(commission_opened),
            current = commission_opened,
            percent = ((current - past) / (current || 1)) * 100
        details.current = current
        details.past = past
        details.percent = percent
        feeling = commission_opened > 0 ? 'P' : 'Z'
        value = parseFloat(commission_opened)
    }

    return {
        on_request: on_request,
        title: 'dashboard.commission_opened',
        link: '/commission',
        tooltip_message: 'dashboard.tooltip_message.bonification',
        value: value,
        series: series,
        details: details,
        feeling: feeling,
        type: 'money'
    }
}



/**
 * @param visitors_totals
 * @param on_request
 * @return {null|{series, value}}
 */
export const getTotalVisitors = ({ visitors_totals, on_request }) => {
    let value = 0,
        details = { current: 0, past: 0, percent: 0 },
        series = MAP_SERIES([]),
        feeling = 'Z'

    if (visitors_totals) {
        let past = visitors_totals.range.past.data[0].quantity,
            current = visitors_totals.range.current.data[0].quantity,
            percent = ((current - past) / (current || 1)) * 100
        details.current = current
        details.percent = percent
        details.past = past
        feeling = visitors_totals.feeling
        value = visitors_totals.value
        series = MAP_SERIES(visitors_totals.series[0].quantity)
    }

    return {
        on_request: on_request,
        title: 'dashboard.visitors',
        link: '',
        tooltip_message: '',
        value: value,
        series: series,
        details: details,
        feeling: feeling,
        type: 'number'

    }
}

export const getWidgets = (state, getters) => {

    if (getters.getDashboardMode === 'commission') {
        return [
            getters.getTotalVisitors,
            getters.getTotalOrderQuantity,
            getters.getTotalOrderSum,
            getters.getTotalCommissionOpened,
        ]
    } else {
        return getters.rewardWidgets
    }

}

/**
 * @param visitor_graph
 * @return {*[]|*}
 */
export const getVisitantsGraphData = ({ visitor_graph }) => {

    if (visitor_graph) {
        let dt = visitor_graph.map(v => parseFloat(v.total))
        if ((15 - dt.length) >= 1) {
            while (15 - dt.length >= 1) {
                dt = [0, ...dt]
            }
        }
        return dt
    }

    return []
}

/**
 * @param reward_points_range
 * @return {*[]|*}
 */
export const getRewardPointGraphData = ({ reward_points_range }) => {

    if (reward_points_range) {
        let dt = reward_points_range.map(v => parseFloat(v.total))
        if ((15 - dt.length) >= 1) {
            while (15 - dt.length >= 1) {
                dt = [0, ...dt]
            }
        }
        return dt
    }

    return []
}

/**
 * @param on_request
 */
export const isOnRequest = ({ on_request }) => on_request

/**
 * @param ecomm
 */
export const getEcomm = ({ ecomm }) => ecomm

export const getSpread = ({ spread }) => spread

export const hasSpread = ({ spread }) => {
    return (Object.values(spread || {}).filter((sp) => sp.value && sp.value.length)).length > 0
}

export const getPartnerId = (state, getters, rootState, rootGetter) => {
    return rootGetter['auth/userPartnerId']
}