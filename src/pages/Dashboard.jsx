import { DollarSign, ShoppingCart, Package, Users } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import RevenueChart from '../components/dashboard/RevenueChart';
import SalesChart from '../components/dashboard/SalesChart';
import RecentOrders from '../components/dashboard/RecentOrders';
import TopProducts from '../components/dashboard/TopProducts';
import OrderStatus from '../components/dashboard/OrderStatus';
import { 
  kpiData, 
  revenueData, 
  salesByCategory, 
  recentOrders, 
  topProducts,
  orderStatusData 
} from '../data/demoData';
import 'bootstrap/dist/css/bootstrap.min.css';

const Dashboard = () => {
  return (
    <>
      <style>{`
        .dashboard-container {
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
        }

        .dashboard-section {
          margin-bottom: 1.5rem;
        }

        @media (max-width: 767px) {
          .dashboard-section {
            margin-bottom: 1rem;
          }
        }

        /* Fix for charts and tables */
        .chart-container,
        .table-container {
          width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
        }

        .chart-container > div,
        .table-container > div {
          min-width: 0;
          max-width: 100%;
        }

        /* Ensure responsive tables */
        .table-responsive {
          display: block;
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
      `}</style>

      <div className="dashboard-container">
        {/* KPI Cards */}
        <div className="row g-3 g-lg-4 dashboard-section">
          <div className="col-12 col-sm-6 col-lg-3">
            <KPICard
              title="Total Revenue"
              value={kpiData.revenue.value}
              change={kpiData.revenue.change}
              period={kpiData.revenue.period}
              icon={DollarSign}
              format="currency"
              color="purple"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <KPICard
              title="Total Orders"
              value={kpiData.orders.value}
              change={kpiData.orders.change}
              period={kpiData.orders.period}
              icon={ShoppingCart}
              color="blue"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <KPICard
              title="Total Products"
              value={kpiData.products.value}
              change={kpiData.products.change}
              period={kpiData.products.period}
              icon={Package}
              color="orange"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <KPICard
              title="Total Customers"
              value={kpiData.customers.value}
              change={kpiData.customers.change}
              period={kpiData.customers.period}
              icon={Users}
              color="green"
            />
          </div>
        </div>

        {/* Charts Row */}
        <div className="row g-3 g-lg-4 dashboard-section">
          <div className="col-12 col-xl-8">
            <div className="chart-container">
              <RevenueChart data={revenueData} />
            </div>
          </div>
          <div className="col-12 col-xl-4">
            <div className="chart-container">
              <OrderStatus data={orderStatusData} />
            </div>
          </div>
        </div>

        {/* Sales and Tables Row */}
        <div className="row g-3 g-lg-4 dashboard-section">
          <div className="col-12 col-xl-7">
            <div className="chart-container">
              <SalesChart data={salesByCategory} />
            </div>
          </div>
          <div className="col-12 col-xl-5">
            <div className="table-container">
              <TopProducts products={topProducts} />
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="row g-3 g-lg-4 dashboard-section">
          <div className="col-12">
            <div className="table-container">
              <RecentOrders orders={recentOrders} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
