import { validateLuhn } from "./numbersManipulation";
import i18n from "@/i18n/wrappers/i18n";

const t = i18n.global.t;

export function checkPrePaidCardNumber(value) {
  const validateCode =
      value.substring(0, 7) == "5290 53" ||
      value.substring(0, 7) == "2230 60" ||
      value.substring(0, 7) == "2330 26",
    validateLength = value.length == 19;

  return (
    (validateLuhn(value) && validateCode && validateLength) ||
    t("validations.numbers_manipulations.invalid_number_card")
  );
}

export const emailMatchValidation = (value, currentValue, field) => {
  const validateEmail = /\S+@\S+\.\S+/;

  return (
    (validateEmail.test(value) && value === currentValue) ||
    t(
      `validations.string_manipulations.${
        value ? "unmatched_field" : "required_field"
      }`,
      { field: field }
    )
  );
};
