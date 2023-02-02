import { setBearerToken } from "@/shared/http";

/**
 * Putting the token in the header for authentic calls
 *
 * @param token
 */
export const setHeaderToken = (token) => setBearerToken(token);

/**
 * @returns {string}
 */
export const getLocalToken = () => localStorage.getItem("token");

/**
 * Deleting token from localStorage
 */
export const deleteLocalToken = () => localStorage.removeItem("token");

/**
 * putting token in localStorage
 * @param token
 */
export const setLocalToken = (token) => localStorage.setItem("token", token);

export const logOutOnUnauthorized = (message) => {
  if (message.toLowerCase() === "unauthorized") {
    deleteLocalToken();
    window.location.reload();
  }
};
