export const formFields = [
  {
    step: 1,
    fields: [
      {
        name: "name",
        value: "",
        type: "text",
        label: "Nome completo",
        mask: undefined,
        caption: undefined,
        placeholder: undefined,
        rules: [
          (val) => (val && val.length > 0) || "O campo nome é obrigatório",
        ],
      },
      {
        name: "email",
        value: "",
        type: "email",
        label: "Email",
        mask: undefined,
        placeholder: "nome@email.com",
        caption: "Um email com sua senha será enviado para o endereço.",
        rules: [
          (val) => (val && val.length > 0) || "O campo email é obrigatório",
        ],
      },
      {
        name: "celular",
        value: "",
        type: "text",
        label: "Celular",
        mask: "(##) #####-####",
        placeholder: "(XX) XXXXX-XXXX",
        caption: undefined,
        rules: [
          (val) => (val && val.length > 0) || "O campo celular é obrigatório",
        ],
      },
    ],
  },
];

export const getFormFieldsByStep = (step) => {
  return formFields.find((field) => field.step === step);
};
