import i18n from "@/i18n/wrappers/i18n";
import moment from "moment";

const t = i18n.global.t;

export const formatDate = (date) => moment(date).format("DD/MM/YY");

export const formatFullDate = (date) => moment(date).format("DD/MM/YYYY");

export function toMoney(value) {
  return parseFloat(value)
    .toFixed(2)
    .replace(".", ",")
    .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
}

export function toMoneyLabel(value) {
  return `${t("global.moneyTypeLabel")} ${toMoney(value)}`;
}

export function checkPrePaidCardNumber(value) {
  return (
    value.substring(0, 7) == "5290 53" ||
    t("validations.numbers_manipulations.invalid_number_card")
  );
}
