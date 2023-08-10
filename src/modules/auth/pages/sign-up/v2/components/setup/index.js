import { removeCharsCpf } from "@/shared/helpers/stringManipulations";

/**
 * inputs to use on sign up step one by company type
 * @param {*} type
 */
export const signUpStepOneConfig = (type, isSNRequired) => {
  const conf =
    type === "pf"
      ? [
          "complete_name",
          "document_cpf",
          isSNRequired == "0" ? "instagram" : "instagram_req",
          "celular",
        ]
      : [
          "fantasy_name",
          "name_default_contact",
          "document_pj",
          "document_cpf_contact",
          "celular_pj",
          isSNRequired == "0" ? "instagram" : "instagram_req",
        ];

  return conf;
};

/**
 * initial values to use on sign up step one by company type
 * @param {*} route
 */
export const getInitialValues = (route) => ({
  celular: "",
  instagram: "",
  document_pj: "",
  fantasy_name: "",
  document_cpf: "",
  document_cpf_contact: "",
  complete_name: route || "",
  name_default_contact: route || "",
});

export const getCelularField = (formData) => {
  const celularField =
    formData.type_person === "pf" ? formData.celular : formData.celular_pj;

  return celularField.length ? celularField : null;
};

/**
 * generate payload to send on sign up service
 * @param {*} recaptcha
 * @param {*} formData
 * @param {*} socialNetworks
 * @param {*} parentSlug
 * @param {*} indicated_by
 * @returns
 */
export const generateSignUpPayload = (
  recaptcha,
  formData,
  socialNetworks,
  parentSlug,
  indicated_by
) => {
  return {
    recaptcha_response: recaptcha.token,
    slug_parent: parentSlug,
    slug: formData.store_name,
    email: formData.email,
    password: formData.password,
    pf_pj: formData.type_person,
    celular: getCelularField(formData),
    facebook_id: formData.facebook_id,
    opt_in: formData.opt_in,
    ...socialNetworks,
    ...(formData.type_as ? { partner_type: formData.type_as } : {}),
    ...(formData.type_person === "pf"
      ? {
          pf_cpf: removeCharsCpf(formData.document_cpf),
          nome: formData.complete_name,
        }
      : {
          pj_nome_contato: formData.name_default_contact,
          pj_fantasia: formData.fantasy_name,
          pj_cnpj: formData.document_pj,
          pf_cpf: removeCharsCpf(formData.document_cpf_contact),
          pj_cnaes: formData.cnaes,
        }),
    ...(indicated_by ? { slug_indicated_by: indicated_by } : {}),
  };
};
