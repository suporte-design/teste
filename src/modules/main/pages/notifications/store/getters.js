/**
 Export all getters from state
*/

import { orderBy } from 'lodash'

/**
 * @param notificationsOnRequest
 * @returns {*[]|*}
 */
export const getNotificationsOnRequest = ({ notificationsOnRequest }) => {
    return notificationsOnRequest
}
/**
 * @param notifications
 * @returns {*[]|*}
 */
export const getAllNotifications = ({ notifications }) => {
    if(notifications.data){
        return orderBy(notifications.data, 'read_at', 'desc')
    }

    return []
}

/**
 * @param notifications
 * @returns {*[]|*}
 */
export const getUnreadNotifications = ({ notifications }) => {
    if(notifications.data){
        return notifications.data.filter( notification => notification.read_at === null  )
    }
    return []
}

