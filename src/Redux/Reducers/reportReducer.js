import { GET_SALES_REPORT, GET_SALES_REPORT_ERROR, GET_SALES_REPORT_LOADING } from "../Type";


const initialState = {
  salesReport: null,
  reportLoading: false,
  reportError: null,
};

const reportReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_SALES_REPORT_LOADING:
      return {
        ...state,
        reportLoading: true,
        reportError: null,
      };

    case GET_SALES_REPORT:
      return {
        ...state,
        salesReport: action.payload?.data || action.payload || null,
        reportLoading: false,
        reportError: null,
      };

    case GET_SALES_REPORT_ERROR:
      return {
        ...state,
        reportLoading: false,
        reportError: action.payload,
      };

    default:
      return state;
  }
};

export default reportReducer;
