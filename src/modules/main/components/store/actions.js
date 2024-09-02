import services from "@/shared/http";
import * as types from "./mutation-types";
import {
  cacheHandler,
  setCache,
} from "@/shared/helpers/cache/sessionCacheHelper";

/**
 * set checklists
 *
 * @param commit
 * @param payload
 */
export const setChecklistAction = async ({ commit }, payload) => {
  await commit(types.SET_CHECKLISTS, payload);
};

/**
 * set checklists
 *
 * @param commit
 * @param payload
 */
export const setShowLatterChecklistAction = ({ commit }, payload) => {
  commit(types.SET_SHOW_LATTER_CHECKLIST, payload);
};

/**
 * Action to fetch checklists data.
 *
 * @param dispatch
 * @param {boolean} isCached - Whether to check for cached data.
 * @returns {Promise<unknown>}
 */
export const fetchChecklistsAction = ({ dispatch }, isCached) => {
  alert(isCached);
  return new Promise((resolve, reject) => {
    const prefix = "checklist"; // Prefixo que será usado para o cache

    cacheHandler(
      prefix,
      {
        onCacheHit: async (cachedData) => {
          try {
            // Despachar a ação setChecklistAction com os dados do cache
            await dispatch("setChecklistAction", cachedData);
            resolve(); // Resolver a Promise, pois os dados foram carregados do cache
          } catch (error) {
            reject(error); // Rejeitar a Promise em caso de erro
          }
        },
      },
      isCached
    )
      .then((cacheResult) => {
        console.log("cacheResult", cacheResult);
        if (!cacheResult.isCacheHit) {
          // Caso não haja cache ou isCached seja falso, fazer a requisição à API
          services.components
            .list()
            .then((checklists) => {
              try {
                // Armazenar o resultado no cache
                setCache(prefix, checklists);
                // Despachar as ações com os dados obtidos da API
                dispatch("setChecklistAction", checklists).finally(resolve); // Resolver a Promise após dispatch
              } catch (error) {
                reject(error); // Rejeitar a Promise em caso de erro
              }
            })
            .catch((error) => reject(error)); // Rejeitar a Promise se a requisição falhar
        }
      })
      .catch(reject); // Rejeitar a Promise em caso de erro no cacheHandler
  });
};

export const checkUpChecklistAction = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.components
      .verify({ id: payload.id })
      .then(async () => {
        await dispatch("fetchChecklistsAction", false);
        resolve();
      })
      .catch((error) => reject(error));
  });
};

export const undoChecklistAction = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.components
      .undoVerify({ id: payload.id })
      .then(async () => {
        await dispatch("fetchChecklistsAction", false);
        resolve();
      })
      .catch((error) => reject(error));
  });
};
export const seenChecklistAction = ({ dispatch }, payload) => {
  return new Promise((resolve, reject) => {
    services.components
      .seen({ id: payload.id })
      .then(async () => {
        await dispatch("fetchChecklistsAction", false);
        resolve();
      })
      .catch((error) => reject(error));
  });
};
