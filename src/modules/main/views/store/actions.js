import * as types from "@/modules/main/views/store/mutation-types";
import services from "@/shared/http";

export const setParam = ({ commit }, payload) => {
  commit(types.SET_PARAM, payload);
};

export const setMissionMenu = ({ commit }, payload) => {
  commit(types.SET_MISSION_MENU, payload);
};

export const fetchParametersByKeys = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.me_store
      .params(payload)
      .then((res) => {
        dispatch("setParam", res);
        resolve();
      })
      .catch((error) => reject(error));
  });
};

export const fetchMissionMenu = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.me_store
      .params(payload)
      .then((res) => {
        dispatch("setMissionMenu", res);
        resolve();
      })
      .catch((error) => reject(error));
  });
};
