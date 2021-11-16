import Cookies from 'js-cookie';

/**
 * @returns {string}
 */
export const getLocalSlug = () => Cookies.get('slug')

/**
 * Deleting slug from localStorage
 */
export const deleteLocalSlug = () => Cookies.remove('slug')

/**
 * putting slug in localStorage
 * @param slug
 */
export const setLocalSlug = slug => Cookies.set('slug', slug, { expires: 7 })