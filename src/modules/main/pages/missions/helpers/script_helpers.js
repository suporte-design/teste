import i18n from "@/i18n/wrappers/i18n";
import moment from "moment";

const t = i18n.global.t;

/**
 * generate formData from payload dinamically
 * @param {*} payload
 */
export const generateformData = (payload) => {
  const formData = new FormData();

  Object.keys(payload).forEach((key) => {
    if (payload[key] instanceof Array)
      payload[key].forEach((i) => formData.append(key, i));
    else formData.append(key, payload[key]);
  });

  return formData;
};

/**
 * get mission item label
 * @param {*} rewards
 * @param {*} credits
 */
export const getLabel = (rewards, credits) =>
  rewards > 0 && credits > 0
    ? t("missions.credit_if_complete_with_reward", { value: credits })
    : rewards === 0 && credits > 0
    ? t("missions.credit_if_complete_show", { value: credits })
    : rewards > 0 && credits === 0
    ? t("missions.credit_if_complete_only_reward")
    : t("missions.only_reward");

/**
 * @param {*} mission
 */
export const getEventPeriod = (mission) =>
  mission.time_in_days
    ? t("missions.time_in_days", { value: mission.time_in_days })
    : t("missions.period", {
        d1: moment(mission.start_at).format("DD/MM/YY"),
        d2: moment(mission.end_at).format("DD/MM/YY"),
      });

/**
 * @param {*} title
 */
export const formatTitle = (title) =>
  title.length > 30 ? `${title.substring(0, 30)}...` : title;
