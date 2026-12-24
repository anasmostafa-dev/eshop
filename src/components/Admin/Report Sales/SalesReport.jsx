import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSalesReport } from "@/Redux/Actions/reportAction";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import KpiSalesReports from "./KpiSalesReports";
import SalesAnalyticsSection from "./SalesAnalyticsSection/SalesAnalyticsSection";
import SalesFilterHeader from "./SalesFilterHeader";
import SalesTable from "./SalesTable";

const mapFiltersToQuery = (filters = {}) => {
  const params = {};
  if (filters.dateRange === "today") params.range = "1d";
  else if (filters.dateRange === "thisWeek") params.range = "7d";
  else if (filters.dateRange === "thisMonth") {
    const now = new Date();
    params.startDate = new Date(now.getFullYear(), now.getMonth(), 1)
      .toISOString()
      .slice(0, 10);
  }

  if (filters.startDate) params.startDate = filters.startDate;
  if (filters.endDate) params.endDate = filters.endDate;
  if (filters.status && filters.status !== "all") params.status = filters.status;
  if (filters.paymentMethod && filters.paymentMethod !== "all") {
    params.paymentMethod = filters.paymentMethod;
  }
  return params;
};

const SalesReport = () => {
  const dispatch = useDispatch();
  const { salesReport, reportLoading } = useSelector(
    (state) => state.report || {},
  );
  const [queryParams, setQueryParams] = useState({});

  useEffect(() => {
    dispatch(getSalesReport(queryParams));
  }, [dispatch, queryParams]);

  const handleFilterChange = useCallback((filters) => {
    setQueryParams(mapFiltersToQuery(filters));
  }, []);

  return (
    <div className="p-6 space-y-6  min-h-screen font-sans" dir="rtl">
      <KpiSalesReports data={salesReport?.kpis} />
      <SalesFilterHeader onFilterChange={handleFilterChange} />

      {reportLoading && !salesReport ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner />
        </div>
      ) : (
        <>
          

          <SalesAnalyticsSection
            chartData={salesReport?.salesChart || []}
            topProducts={salesReport?.topProducts || []}
            paymentMethods={salesReport?.paymentMethods}
          />

          <SalesTable salesData={salesReport?.salesDetails || []} />
        </>
      )}
    </div>
  );
};

export default SalesReport;
