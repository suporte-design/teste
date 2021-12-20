import { orderBy } from 'lodash'
/**
 * @param state
 * @returns {{}}
 */
export const getChecklists = ( state ) => {

    //let uncheckChecklist = filter(state.checklists, (c) => c.checked === false )

    //if(uncheckChecklist.length === 0){
    //
    //}

    return orderBy(orderBy(state.checklists, 'sequence'), 'checked')
}


/**
 * @param show_latter
 * @returns {*}
 */
export const isShowLatter = ({ show_latter }) => {
    return show_latter
}