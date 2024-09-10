import {
  /*
  celularRule,
  cnpjRule,
  cpfRule,
  dateRule,
  emailRule,
  fullNameRule,
  */
  requiredRule,
  //slugRule,
  //validateAlphaNumericInput,
} from "@/shared/helpers/customValidation/index";
import { brUFs } from "@/shared/form-presets/data";
import i18n from "@/i18n/wrappers/i18n";
import { validateCep } from "validations-br";

const t = i18n.global.t;

export const partnerTypes = ["pf", "pj"].map((type) => ({
  value: type,
  label: t(`signup.partner_types.${type}`),
}));

export const formFields = [
  {
    step: 1,
    label: "Por favor, informe seu CEP:",
    fields: [
      {
        name: "end_cep",
        value: "",
        type: "text",
        label: t("forms.labels.zip_code"),
        mask: "#####-###",
        caption: undefined,
        placeholder: undefined,
        rules: [
          (val) => requiredRule(val, t("forms.labels.zip_code")),
          (val) => validateCep(val),
        ],
        class: "col-12 col-md-6",
      },
      {
        name: "end_uf",
        value: "",
        type: "select",
        label: t("forms.labels.state"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.state"))],
        options: brUFs().map((uf) => uf.label),
        class: "col-12 col-md-6",
      },
      {
        name: "end_rua",
        value: "",
        type: "text",
        label: t("forms.labels.address"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.address"))],
        class: "col-12",
      },
      {
        name: "end_bairro",
        value: "",
        type: "text",
        label: t("forms.labels.district"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.district"))],
        class: "col-12",
      },
      {
        name: "end_cidade",
        value: "",
        type: "text",
        label: t("forms.labels.city"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.city"))],
        class: "col-12",
      },
    ],
  },
];

export const getFormFieldsByStep = (step) => {
  return formFields.find((field) => field.step === step);
};

export function formatData(data) {
  const formattedData = {};

  data.forEach((item) => {
    formattedData[item.name] = item.value;
  });

  return formattedData;
}

// Campos do formulário que mapeiam para os valores da resposta do cepPromise
export const promisseFields = [
  { city: "end_cidade" },
  { neighborhood: "end_bairro" },
  { state: "end_uf" },
  { street: "end_rua" },
];
