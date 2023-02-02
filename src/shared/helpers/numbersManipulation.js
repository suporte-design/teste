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

export function duplicateCount(string) {
  const stringUnspaced = string.replaceAll(" ","")
   let regex = (/^(?!(\d)\1{9,})\d*$/);
   return regex.test(stringUnspaced);
}

export function validateLuhn(numberMasked) {
  const number = numberMasked.replaceAll(" ","")
  let sum = 0;
  let alternate = false;
  for (let i = number.length - 1; i >= 0; i--) {
    let n = parseInt(number.charAt(i), 10);
    if (alternate) {
      n *= 2;
      if (n > 9) {
        n = (n % 10) + 1;
      }
    }
    sum += n;
    alternate = !alternate;
  }
  return (sum % 10 === 0);
}


export function checkPrePaidCardNumber(value) {
  let cardNumberLength = false;
  if (value.length == 19 && duplicateCount(value.substring(7, 19))) {
    cardNumberLength = true;
    return (
      (value.substring(0, 7) == "5290 53" && cardNumberLength && validateLuhn(value)) ||
      t("validations.numbers_manipulations.invalid_number_card")
    );
  }
  return t("validations.numbers_manipulations.invalid_number_card");
}

