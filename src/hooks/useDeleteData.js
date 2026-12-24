import baseUrl from "@/Api/baseURL";

export const useDeleteData = async (url, params) => {
  const res = await baseUrl.delete(url, params);
  return res.data;
};
