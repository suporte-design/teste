import Cookies from "js-cookie";

export const generateUtmUrl = (obj) =>
  Cookies.set("utm_params", JSON.stringify(obj), { expires: 60 });

export const getUtmParams = () => Cookies.get("utm_params");

export const deleteUtmParams = () => {
  if (Cookies.get("utm_params")) Cookies.remove("utm_params");
};
