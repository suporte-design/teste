import {
  /*
  celularRule,
  cnpjRule,
  cpfRule,
  dateRule,
  emailRule,
  fullNameRule,
  */
  dateRule,
  requiredRule,
  requiredRuleForObjects,
  //slugRule,
  //validateAlphaNumericInput,
} from "@/shared/helpers/customValidation/index";
import i18n from "@/i18n/wrappers/i18n";
import { validateCep } from "validations-br";
import { brUFs, ethnicityOption } from "@/shared/form-presets/data";
import moment from "moment";

const t = i18n.global.t;

export const partnerTypes = ["pf", "pj"].map((type) => ({
  value: type,
  label: t(`signup.partner_types.${type}`),
}));

export const formFields = [
  {
    step: "address_step",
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
  {
    step: "pf_or_pj_step",
    label: t("account.parameterized_registration.pf_pj_helper"),
    fields: [
      {
        name: "pf_rg",
        value: "",
        type: "text",
        label: t("forms.labels.document_rg"),
        mask: "##.###.###-##",
        caption: undefined,
        placeholder: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.document_rg"))],
        class: "col-12",
      },
      {
        name: "pf_nascimento",
        value: "",
        type: "date",
        label: t("global.pf_nascimento"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [
          (val) => requiredRule(val, t("global.pf_nascimento")),
          (val) => dateRule(val, t("global.pf_nascimento")),
        ],
        class: "col-12",
      },
      {
        name: "ethnicity_id",
        value: "",
        type: "select",
        label: t("forms.labels.ethnicity"),
        mask: undefined,
        placeholder: undefined,
        caption: t("forms.labels.ethnicity_help"),
        rules: [
          (val) => requiredRuleForObjects(val, t("forms.labels.ethnicity")),
        ],
        options: ethnicityOption(),
        class: "col-12",
      },
    ],
  },
];

export const fillingInPreviousData = (partnerData, step) => {
  const fields = getFormFieldsByStep(step).fields;

  fields.forEach((field) => {
    const dataToUse = partnerData[field.name];

    if (field.type == "text") field.value = dataToUse;

    if (field.type == "date")
      field.value = moment(dataToUse).format("YYYY-MM-DD");

    /*
    if (field.type == "select") {
      if (
        Array.isArray(field.options) &&
        typeof field.options[0] === "object"
      ) {
        const selectedOption = field.options.find(
          (option) => option.value === dataToUse
        );
        field.value = selectedOption
          ? field.options.indexOf(selectedOption)
          : null;
      } else {
        const index = field.options.indexOf(dataToUse);
        field.value = index !== -1 ? index : null;
      }
        
    }
      */
  });

  return fields;
};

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
