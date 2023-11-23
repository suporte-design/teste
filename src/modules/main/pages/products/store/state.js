/**
 * all states from store
 */
export default {
  store_products: {},
  favorites_products: {},
  store_search_filter: "",
  favorite_search_filter: "",
  landing_page_link: "",
  checkout_data: [],
  open_checkout_side: false,
  checkout_link: "",
  checkout_params: {
    prefixUrl: "https://www.maccosmetics.com.br/o_/teste/s/",
    sufixUrl:
      "/go/%252fcheckout%252fviewcart%252etmpl%253fapplied_offer_confirm%253d0%2526o%253dteste",
    rules: {
      maxSkuQuantity: {
        value: 2,
        label: "Quantidade máxima de produtos selecionados: 2",
      },
      maxTotalItems: {
        value: 3,
        label: "Quantidade máxima de itens por produtos: 3",
      },
      maxPurchaseAmount: {
        value: 1000,
        label: "Subtotal máximo para checkout: R$ 1000,00",
      },
    },
  },
  checkout_rules: [
    {
      value: 2,
      label: "Quantidade máxima de produtos selecionados: 2",
    },
    {
      value: 3,
      label: "Quantidade máxima de itens por produtos: 3",
    },
    {
      value: 1000,
      label: "Subtotal máximo para checkout: R$ 1000,00",
    },
  ],
};
