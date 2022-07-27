import {orderBy, pickBy,map, flatten, find} from "lodash";

export const filterSection = (sections) => orderBy(pickBy(
        sections, (s) => s.is_active === 1 && (s.contents && s.contents.length) ),
    'sequence'
)

export const flattenSectionToContent = ( sections ) =>
    flatten(map(sections, ({contents}) => contents))

export const contentHasFinished = (content) => {
    return !!(content.schoolclass
        && content.schoolclass
        && content.schoolclass.finished_at !== null
    )
}

export const findNextContentAvailable = ( sections ) => {
    return find(flattenSectionToContent(sections),
        (content) => !contentHasFinished(content))
}