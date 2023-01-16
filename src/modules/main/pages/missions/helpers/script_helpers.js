/**
 * generate formData from payload dinamically
 * @param {*} payload
 */
export const generateformData = (payload) => {
  const formData = new FormData();

  Object.keys(payload).forEach((key) => {
    if (payload[key] instanceof Array)
      payload[key].forEach((i) => formData.append(key, i));
    else formData.append(key, payload[key]);
  });

  return formData;
};
