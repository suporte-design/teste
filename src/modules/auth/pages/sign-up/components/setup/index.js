/**
 * inputs to use on sign up step one by company type
 * @param {*} type
 */
export const signUpStepOneConfig = (type) => {
  const conf =
    type === "pf"
      ? ["complete_name", "document_cpf", "instagram_req", "phone"]
      : [
          "fantasy_name",
          "name_default_contact",
          "document_pj",
          "document_cpf_contact",
          "instagram_req",
          "phone",
        ];

  return conf;
};
