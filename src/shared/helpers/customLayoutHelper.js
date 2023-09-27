import Cookies from "js-cookie";

const CUSTOM_LAYOUT = "customLayout";

export const setCustomLayout = (layout) => {
  Cookies.set(CUSTOM_LAYOUT, layout, {
    expires: 365,
    path: "/",
    sameSite: "strict",
  });
};

export const getCustomLayout = () => {
  const data = Cookies.get(CUSTOM_LAYOUT);
  return data
    ? JSON.parse(data)
    : {
        body_background: "#E0E0E0",
        navbar_background: "#FFFFFF",
        menu_top_background: "#2F3235",
        menu_itens_background: "#222222",
        menu_itens_text_color: "#FFFFFF",
      };
};
