/**
 Export all getters from state
*/

/**
 * @param courses
 * @returns {*[]|*}
 */
export const getCourses = ({ courses }) => {
    if(courses.data){
        return courses.data
    }

    return []
}

/**
 * @param categories
 * @returns {*}
 */
export const getPaginationResource = ( { courses } ) => {
    let pagination = Object.assign({ current_page: 1 }, courses)
    delete pagination.data
    return pagination;
}

/**
 * @param in_request
 */
export const getInRequest = ({ in_request }) => in_request

/**
 * @param badges_changed
 */
export const getBadgeChanges = ({ badges_changed }) => badges_changed

/**
 * @param categories
 */
export const getCategories = ({ categories }) => categories

/**
 * @param filter
 */
export const getFilter = ({ filter }) => filter

/**
 * @param tab_mode
 */
export const getTabMode = ({ tab_mode }) => tab_mode

/**
 * badges list
 *
 * @param filter
 * @param getters
 * @returns {*[]}
 */
export const inFilterBadges = ({ filter }, getters) => {
    let badges = []
    if(filter.value){
        badges.push({
            type: 'value',
            label: 'Valor até R$ '+ filter.value,
            value: filter.value
        })
    } else if(filter.value === 0){
        badges.push({
            type: 'value',
            label: 'Apenas Gratuitos',
            value: filter.value
        })
    }

    if(filter.q){
        badges.push({
            type: 'q',
            label: filter.q.slice(0, 40)+'...',
            value: filter.q
        })
    }
    if(filter.categories){
        getters.getCategories.forEach( category => {
            if(filter.categories.indexOf(category.id) !== -1){
                badges.push({
                    type: 'categories',
                    label: category.category,
                    value: category.id
                })
            }
        })
    }
    return badges;
}
