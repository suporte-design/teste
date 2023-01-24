import i18n from "@/i18n/wrappers/i18n";

const t = i18n.global.t;
/**
 * to money value format
 *
 * @param value
 * @returns {string}
 */
export function toMoney(value) {
  return parseFloat(value)
    .toFixed(2)
    .replace(".", ",")
    .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
}

/**
 * to money value with local format
 *
 * @param value
 * @returns {string}
 */
export function toMoneyLabel(value) {
  return `${t("global.moneyTypeLabel")} ${toMoney(value)}`;
}

export function duplicateCount(string) {
  const stringArray = string.replaceAll(" ","")

  let numbers = ["0000000000","1111111111","2222222222",
  "3333333333",
  "4444444444",
  "5555555555",
  "6666666666",
  "7777777777",
  "8888888888",
  "9999999999"]
  for(let i = 0;i< numbers.length; i++){
    if(numbers[i] == stringArray){
      return false
    }
  }

return true 

}

/**
 * to money value with local format
 *
 * @param value
 * @returns {string}
 */
export function checkPrePaidCardNumber(value) {
  let cardNumberLength = false;
  console.log(duplicateCount(value.substring(7, 19)));
  if (value.length == 19 && duplicateCount(value.substring(7, 19))) {
    cardNumberLength = true;
    return (
      (value.substring(0, 7) == "5290 53" && cardNumberLength) ||
      t("validations.numbers_manipulations.invalid_number_card")
    );
  }
  return t("validations.numbers_manipulations.invalid_number_card");
}
