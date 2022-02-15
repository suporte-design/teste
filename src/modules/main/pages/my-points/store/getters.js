import {sum, filter, map} from 'lodash'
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


export const getTotalCounted = ({ points }) => {
    let filtered = filter(points, (point) => point.e_type === "point"  ),
        total = sum(map( filtered, (p) => p.amount )) - sum(map( filtered, (p) => p.points_rescue ))

    return total || 0
}

/**
 * @param points_in_request
 * @returns {*[]|*}
 */
export const isPointerInRequest = ({ points_in_request }) => {
    return points_in_request || false
}

/**
 * @param faq_questions
 * @returns {*[]|*}
 */
export const getFaqQuestions = ({ faq_questions }) => {
    return faq_questions
}