import baseUrl from "@/Api/baseURL";

export const useInsertData = async (url, params, config = {}) => {
  const res = await baseUrl.post(url, params, config);
  return res.data;
};
