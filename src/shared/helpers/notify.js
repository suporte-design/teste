import { Notify } from "quasar";
import i18n from "@/i18n/wrappers/i18n";
import { LogOutUnauthenticated } from "@/modules/auth/storage";
const t = i18n.global.t;

const getMessage = (message, translate) => (translate ? t(message) : message);

export const notifySuccess = (message = "notify.success", translate = true) => {
  Notify.create({
    message: getMessage(message, translate),
    type: "positive",
    color: "light-blue-8",
    position: "top-right",
  });
};

export const notifyInfo = (message, translate = true) => {
  Notify.create(getMessage(message, translate));
};

export const notifyError = (message = "notify.error", translate = true) => {
  Notify.create({
    message: getMessage(message, translate),
    position: "top-right",
    color: "red",
    icon: "fas fa-exclamation",
  });
};

export const showNotifyFailToResponses422 = (errors) => {
  const allErrors = errors.errors;
  Object.values(allErrors).forEach((message) => {
    Notify.create({
      message: message,
      color: "red",
      position: "top-right",
    });
  });
};

/**
 * notification to fail responses
 */
export const showNotifyFailToResponses = (errors) => {
  const errorData = errors.response.data;
  if (errorData.errors) {
    const allErrors = errors.response.data.errors;
    Object.values(allErrors).forEach((message) => {
      notifyError(message, false);
    });
  } else notifyError(errorData.message, false);

  LogOutUnauthenticated(errorData.message);
};
