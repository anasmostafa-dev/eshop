import PaymentDistribution from "./PaymentDistribution";
import SalesChart from "./SalesChart";
import TopProducts from "./TopProducts";

const SalesAnalyticsSection = ({
  chartData = [],
  topProducts = [],
  paymentMethods,
}) => (
  <div className="space-y-4">
    <SalesChart chartData={chartData} />
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <TopProducts products={topProducts} />
      <PaymentDistribution paymentData={paymentMethods} />
    </div>
  </div>
);

export default SalesAnalyticsSection;
