import Cookies from "js-cookie";

export const setCustomLayout = (layout) => {
  Cookies.set("customLayout", layout, {
    expires: 1,
    path: "/",
    sameSite: "strict",
  });
};

export const getCustomLayout = () => {
  const data = Cookies.get("customLayout");
  return data ? JSON.parse(data) : null;
};
