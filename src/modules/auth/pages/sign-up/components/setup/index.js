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
