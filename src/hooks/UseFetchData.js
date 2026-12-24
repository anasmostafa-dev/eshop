import baseUrl from "@/Api/baseURL";

export const useFetchData = async (url, params) => {
  const res = await baseUrl.get(url, params );
  return res.data;
};
