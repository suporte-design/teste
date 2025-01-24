import labels from "@/shared/form-presets/labels";
import {
  brUFs,
  educationLevels,
  typesAsValues,
  genderOption,
  ethnicityOption,
} from "@/shared/form-presets/data";

/**
 * all data structure to form
 *
 * @type {{}}
 */

const data = {
  password: {
    type: "password",
    name: "password",
    label: labels.password,
    icon: "lock",
  },
  passwordValidation: {
    type: "password",
    name: "passwordValidation",
    debounce: 300,
    label: labels.password,
    icon: "lock",
  },
  passwordConfirmation: {
    type: "password",
    name: "passwordConfirmation",
    label: labels.passwordConfirmation,
    icon: "lock",
  },
  complete_name: {
    name: "complete_name",
    label: labels.complete_name,
    icon: "format_quote",
    maxlength: "100",
  },
  name_default_contact: {
    name: "name_default_contact",
    label: labels.name_default_contact,
    icon: "format_quote",
    maxlength: "100",
  },
  fantasy_name: {
    name: "fantasy_name",
    label: labels.fantasy_name,
    icon: "format_quote",
    maxlength: "100",
  },
  fantasy_name_no_required: {
    name: "fantasy_name",
    label: labels.fantasy_name,
    icon: "format_quote",
    maxlength: "100",
  },
  social_name: {
    name: "social_name",
    label: labels.social_name,
    icon: "person",
    maxlength: "100",
  },
  store_name: {
    name: "store_name",
    label: labels.store_name,
    icon: "format_quote",
    maxlength: "100",
  },
  document_rg: {
    mask: "##.###.###-##",
    name: "document_rg",
    label: labels.document_rg,
    icon: "fingerprint",
    maxlength: "15",
  },
  document_cpf: {
    mask: "###.###.###-##",
    name: "document_cpf",
    label: labels.document_cpf,
    icon: "badge",
    maxlength: "14",
  },
  document_ie: {
    mask: "###.###.###.###",
    name: "document_ie",
    label: labels.document_ie,
    icon: "badge",
    maxlength: "14",
  },
  document_cpf_no_required: {
    mask: "###.###.###-##",
    name: "document_cpf_no_required",
    label: labels.document_cpf,
    icon: "badge",
    maxlength: "14",
  },
  document_cpf_pix: {
    mask: "###.###.###-##",
    name: "document_cpf_pix",
    label: labels.document_cpf,
    icon: "badge",
    maxlength: "14",
  },
  document_pj_pix: {
    mask: "##.###.###/####-##",
    name: "document_pj_pix",
    label: labels.document_pj,
    icon: "badge",
    maxlength: "18",
  },
  document_pj: {
    mask: "##.###.###/####-##",
    name: "document_pj",
    label: labels.document_pj,
    icon: "badge",
    maxlength: "18",
    hint: `
      Caso precise alterar seu CNPJ, entre em contato com o suporte
      <a 
        href="https://forms.clickup.com/9011294536/f/8chuwa8-451/KUTIFDP8QNP6RTVUZD" 
        target="_blank"
        style="color: #0984e3"
      >
      Clicando aqui
      </a>
    `
  },
  document_pj_no_required: {
    mask: "##.###.###/####-##",
    name: "document_pj_no_required",
    label: labels.document_pj,
    icon: "badge",
    maxlength: "18",
  },
  nome: {
    name: "nome",
    label: labels.nome,
    icon: "contact_phone",
  },
  document_cpf_contact: {
    mask: "###.###.###-##",
    name: "document_cpf_contact",
    label: labels.document_cpf_contact,
    icon: "folder_shared",
    maxlength: "14",
  },
  email_contact: {
    type: "email",
    name: "email_contact",
    label: labels.email_contact,
    icon: "email",
    maxlength: "50",
  },
  email: {
    type: "email",
    name: "email",
    label: labels.email,
    icon: "email",
    maxlength: "50",
  },
  emailLogin: {
    type: "email",
    name: "email",
    label: labels.email,
    icon: "email",
    maxlength: "50",
  },
  email_pix: {
    type: "email",
    name: "email_pix",
    label: labels.email,
    icon: "email",
    maxlength: "50",
  },
  phone: {
    mask: "(##) #####-####",
    type: "text",
    name: "phone",
    label: labels.phone,
    icon: "phone",
    maxlength: "15",
  },
  celular: {
    mask: "(##) #####-####",
    type: "text",
    name: "celular",
    label: labels.cel,
    icon: "smartphone",
    maxlength: "15",
  },
  celular_pj: {
    mask: "(##) #####-####",
    type: "text",
    name: "celular_pj",
    label: labels.cel,
    icon: "smartphone",
    maxlength: "15",
  },
  phone_pix: {
    mask: "(##) #####-####",
    type: "text",
    name: "phone_pix",
    label: labels.phone,
    icon: "phone",
    maxlength: "15",
  },
  /*
  pf_pis_pasep: {
    type: "text",
    mask: "###.#####.##-#",
    name: "pf_pis_pasep",
    label: labels.pf_pis_pasep,
    icon: "radio_button_checked",
    maxlength: "15",
  },*/
  sex: {
    options: genderOption(),
    icon: "fas fa-venus-mars",
    type: "select",
    name: "sex",
    label: labels.sex,
    maxlength: null,
  },
  ethnicity: {
    options: ethnicityOption(),
    icon: "group",
    type: "select",
    name: "ethnicity",
    label: labels.ethnicity,
    field_message: labels.ethnicity_help,
    maxlength: null,
  },
  race: {
    icon: "invert_colors",
    type: "text",
    name: "color",
    label: labels.race,
    maxlength: null,
  },
  pf_nascimento: {
    icon: "event",
    "stack-label": true,
    type: "date",
    name: "pf_nascimento",
    label: labels.birthdate,
    maxlength: "10",
  },
  office: {
    icon: "work",
    type: "text",
    name: "office",
    label: labels.office,
    maxlength: null,
  },
  parent_name: {
    icon: "wc",
    type: "text",
    name: "parent_name",
    label: labels.parent_name,
    maxlength: null,
  },
  mother_name: {
    icon: "wc",
    type: "text",
    name: "mother_name",
    label: labels.mother_name,
    maxlength: null,
  },
  uf_birth: {
    options: brUFs(),
    icon: "location_city",
    type: "select",
    name: "uf_birth",
    label: labels.uf_birth,
    maxlength: null,
  },
  city_birth: {
    icon: "location_city",
    type: "text",
    name: "city_birth",
    label: labels.city_birth,
    maxlength: null,
  },
  education: {
    options: educationLevels(),
    icon: "school",
    type: "select",
    name: "education",
    label: labels.education,
    maxlength: null,
  },
  type_as: {
    options: typesAsValues(),
    icon: "format_quote",
    type: "select",
    name: "type_as",
    label: labels.type_as,
    maxlength: null,
  },
  zip_code: {
    icon: "location_on",
    mask: "#####-###",
    type: "text",
    name: "zip_code",
    label: labels.zip_code,
    maxlength: null,
  },
  number: {
    icon: "location_on",
    type: "text",
    name: "number",
    label: labels.number,
    maxlength: null,
  },
  address: {
    readonly: false,
    icon: "location_on",
    type: "text",
    name: "address",
    label: labels.address,
    maxlength: null,
  },
  district: {
    readonly: false,
    icon: "location_on",
    type: "text",
    name: "district",
    label: labels.district,
    maxlength: null,
  },
  city: {
    readonly: false,
    icon: "location_on",
    type: "text",
    name: "city",
    label: labels.city,
    maxlength: null,
  },
  state: {
    options: brUFs().map((uf) => uf.label),
    icon: "location_on",
    type: "select",
    name: "state",
    label: labels.state,
    maxlength: null,
  },
  complement: {
    icon: "location_on",
    type: "text",
    name: "complement",
    label: labels.complement,
    maxlength: null,
  },
  bank: {
    icon: "account_balance",
    type: "select",
    name: "bank",
    label: labels.bank,
    maxlength: null,
  },
  agency: {
    mask: "#".repeat(15),
    icon: "switch_account",
    type: "text",
    name: "agency",
    label: labels.agency,
    maxlength: 15,
  },
  bank_type: {
    icon: "person_outline",
    type: "select",
    options: [
      { value: 1, label: "Conta Corrente" },
      { value: 2, label: "Conta Poupança" },
    ],
    name: "bank_type",
    label: labels.bank_type,
    maxlength: null,
  },
  bank_number: {
    mask: "#".repeat(15),
    icon: "confirmation_number",
    type: "text",
    name: "bank_number",
    label: labels.bank_number,
    maxlength: null,
  },
  bank_number_dv: {
    mask: "#".repeat(5),
    icon: "tag",
    type: "text",
    name: "bank_number_dv",
    label: labels.bank_number_dv,
    maxlength: null,
  },
  facebook: {
    prefix: "facebook.com/",
    icon: "fab fa-facebook-f",
    type: "text",
    name: "facebook",
    label: labels.facebook,
    maxlength: null,
  },
  instagram: {
    prefix: "instagram.com/",
    icon: "fab fa-instagram",
    type: "text",
    name: "instagram",
    label: labels.instagram,
    maxlength: null,
  },
  instagram_req: {
    prefix: "instagram.com/",
    icon: "fab fa-instagram",
    type: "text",
    name: "instagram_req",
    label: labels.instagram_req,
    maxlength: "30",
  },
  whatsapp: {
    prefix: "+55",
    mask: "(##) #####-####",
    type: "text",
    name: "whatsapp",
    label: labels.whatsapp,
    icon: "fab fa-whatsapp",
    maxlength: "15",
  },
  youtube: {
    prefix: "youtube.com/",
    icon: "fab fa-youtube",
    type: "text",
    name: "youtube",
    label: labels.youtube,
    maxlength: null,
  },
  linkedin: {
    prefix: "linkedin.com/in/",
    icon: "fab fa-linkedin",
    type: "text",
    name: "linkedin",
    label: labels.linkedin,
    maxlength: null,
  },
  tiktok: {
    prefix: "tiktok.com/@",
    icon: "fab fa-tiktok",
    type: "text",
    name: "tiktok",
    label: labels.tiktok,
    maxlength: null,
  },
  twitter: {
    prefix: "twitter.com/",
    icon: "fab fa-twitter",
    type: "text",
    name: "twitter",
    label: labels.twitter,
    maxlength: null,
  },
  site: {
    icon: "fas fa-globe",
    type: "text",
    name: "site",
    label: labels.site,
    maxlength: null,
  },
  random_key: {
    icon: "fas fa-key",
    type: "text",
    name: "random_key",
    label: labels.random_key,
    maxlength: null,
  },
};

/**
 * mapped function
 *
 * @param names
 * @returns {*}
 */
export default function (names) {
  let object = {};
  names.map((name) => {
    if (data[name]) {
      object[name] = data[name];
    }
  });

  return object;
}
