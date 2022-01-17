/**
 Export all getters from state
 */
/**
 * @param categories
 * @returns {*[]|*}
 */
export const getCategories = ({ categories }) => {
    return categories
}

/**
 * @param points
 * @returns {*[]|*}
 */
export const getPoints = ({ points }) => {
    return points
}

/**
 * @param total_points
 * @returns {*[]|*}
 */
export const getTotalPoints = ({ total_points }) => {
    return total_points || 0
}
/**
 * @param points_in_request
 * @returns {*[]|*}
 */
export const isPointerInRequest = ({ points_in_request }) => {
    return points_in_request || false
}