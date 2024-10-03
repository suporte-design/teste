import {
  dateRule,
  requiredRule,
  requiredRuleForObjects,
} from "@/shared/helpers/customValidation/index";
import { brUFs, ethnicityOption } from "@/shared/form-presets/data";
import { validateCep } from "validations-br";
import i18n from "@/i18n/wrappers/i18n";
import moment from "moment";

const t = i18n.global.t;

export const partnerTypes = ["pf", "pj"].map((type) => ({
  value: type,
  label: t(`signup.partner_types.${type}`),
}));

export const getAndFormatBankList = () => {
  const bankList = JSON.parse(localStorage.getItem("banksList")) || [];

  return bankList.map((bank) => ({
    value: bank.codigo,
    label: `${bank.codigo} - ${bank.nome}`,
  }));
};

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
  {
    step: "payment_type_step",
    label: t("account.parameterized_registration.select_pix_or_account"),
    fields: [
      {
        name: "bank_code",
        value: "",
        type: "select",
        label: t("forms.labels.bank"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRuleForObjects(val, t("forms.labels.bank"))],
        options: getAndFormatBankList(),
        class: "col-12",
      },
      {
        name: "agency",
        value: "",
        type: "text",
        label: t("forms.labels.agency"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.agency"))],
        class: "col-12",
      },
      {
        name: "type",
        value: "",
        type: "select",
        label: t("forms.labels.bank_type"),
        mask: undefined,
        placeholder: undefined,
        rules: [
          (val) => requiredRuleForObjects(val, t("forms.labels.bank_type")),
        ],
        options: [
          { value: 1, label: "Conta Corrente" },
          { value: 2, label: "Conta Poupança" },
        ],
        class: "col-12",
      },
      {
        name: "current_account",
        value: "",
        type: "text",
        label: t("forms.labels.bank_number"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.bank_number"))],
        class: "col-12 col-md-6",
      },
      {
        name: "current_account_dv",
        value: "",
        type: "text",
        label: t("forms.labels.bank_number_dv"),
        mask: undefined,
        placeholder: undefined,
        caption: undefined,
        rules: [(val) => requiredRule(val, t("forms.labels.bank_number_dv"))],
        class: "col-12 col-md-6",
      },
    ],
  },
];

export const fillingInPreviousData = (partnerData, step) => {
  const fields = getFormFieldsByStep(step).fields;

  fields.forEach((field) => {
    const dataToUse = partnerData[field.name];

    if (field.type === "select") {
      const isOptionObject = typeof field.options[0] === "object";
      const selectedOption = field.options.find((option) =>
        isOptionObject ? option.value === dataToUse : option === dataToUse
      );
      field.value = selectedOption || null;
    } else {
      field.value =
        field.type === "date"
          ? moment(dataToUse).format("YYYY-MM-DD")
          : dataToUse;
    }
  });

  return fields;
};

export const getFormFieldsByStep = (step) => {
  return formFields.find((field) => field.step === step);
};

export function formatData(data) {
  const formattedData = {};

  data.forEach((item) => {
    if (typeof item.value === "object") {
      formattedData[item.name] = item.value.value;
    } else {
      formattedData[item.name] = item.value;
    }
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

export const getPixMask = (type) => {
  if (type === "cpf") return "###.###.###-##";
  if (type === "cnpj") return "##.###.###/####-##";
  if (type === "phone") return "(##) #####-####";
  return undefined;
};

// validations == 'required'
export const getCustomValidations = (validations, label, fieldType) => {
  const validationMethods = {
    required: (value) =>
      fieldType === "select"
        ? requiredRuleForObjects(value, label)
        : requiredRule(value, label),
    date: (value) => dateRule(value, label),
  };

  return validations.map((validation) => {
    return validationMethods[validation];
  });
};
