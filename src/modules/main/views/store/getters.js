/**
 Export all getters from state
*/

/**
 * @param menu_param
 */
export const getMenuParam = ({ menu_param }) => {
  if (Object.keys(menu_param).length) return menu_param.mission_menu.value;
  else return 0;
};
