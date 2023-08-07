const SWITCH_NAME = "flip-b5feeefaa14a84e2d4556adf7c4b54ff";

export const setSwitchCompanies = () =>
  sessionStorage.setItem(SWITCH_NAME, true);

export const getSwitchCompanies = () => sessionStorage.getItem(SWITCH_NAME);

export const deleteSwitchCompanies = () => {
  if (sessionStorage.getItem(SWITCH_NAME))
    sessionStorage.removeItem(SWITCH_NAME);
};
