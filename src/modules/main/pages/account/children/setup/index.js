export const getPartnerTypes = (partner_type) => {
  const type = partner_type == "PJ" ? "cpf" : "cnpj";

  return [
    {
      label: "E-mail",
      value: "email",
      name: "email_pix",
    },
    {
      label: "CPF",
      value: "cpf",
      name: "document_cpf_pix",
    },
    {
      label: "CNPJ",
      value: "cnpj",
      name: "document_pj_pix",
    },
    {
      label: "Número do Celular",
      value: "phone",
      name: "phone_pix",
    },
    {
      label: "Chave Aleatoria",
      value: "random",
      name: "random_key",
    },
  ].filter((el) => el.value != type);
};

export const getFieldsDefinitionsBank = () => ({
  bank: "bank_code",
  agency: "agency",
  bank_type: "type",
  bank_number: "current_account",
  bank_number_dv: "current_account_dv",
});

export const getFieldsDefinitionsPix = () => ({
  email_pix: "email",
  document_cpf_pix: "cpf",
  document_pj_pix: "cnpj",
  phone_pix: "phone",
  random_key: "random",
});
