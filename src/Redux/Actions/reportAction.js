import { useFetchData } from "@/hooks/UseFetchData";
import { GET_SALES_REPORT, GET_SALES_REPORT_ERROR, GET_SALES_REPORT_LOADING } from "../Type";


// @desc   : Get aggregated sales report with filters
export const getSalesReport = (params = {}) => async (dispatch) => {
  try {
    dispatch({
      type: GET_SALES_REPORT_LOADING,
      loading: true,
    });

    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "" && val !== "all") {
        query.append(key, val);
      }
    });

    const qs = query.toString();
    const url = qs ? `/api/v1/reports/sales?${qs}` : "/api/v1/reports/sales";

    const res = await useFetchData(url);

    dispatch({
      type: GET_SALES_REPORT,
      payload: res,
      loading: false,
    });

    return { ok: true, data: res };
  } catch (err) {
    const errorPayload = err?.response?.data || {
      status: "error",
      message: "حدث خطأ أثناء تحميل تقرير المبيعات",
    };

    dispatch({
      type: GET_SALES_REPORT_ERROR,
      payload: errorPayload,
      loading: false,
    });

    return { ok: false, error: errorPayload };
  }
};