import React, { useState, useEffect } from 'react';
import { reportsAPI, adminAPI } from '../utils/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import { 
  Download,
  Calendar,
  BarChart3,
  TrendingUp,
  Users,
  Package,
  DollarSign,
  FileText
} from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminReports = () => {
  const [reports, setReports] = useState({
    dailyRevenue: null,
    weeklyRevenue: null,
    monthlyRevenue: null,
    weightByProduct: null,
    customerStats: null
  });
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });
  const [activeReport, setActiveReport] = useState('daily');

  useEffect(() => {
    fetchAllReports();
  }, []);

  const fetchAllReports = async () => {
    try {
      setLoading(true);
      const params = {
        startDate: dateRange.startDate,
        endDate: dateRange.endDate
      };

      const [dailyRevenue, weeklyRevenue, monthlyRevenue, weightByProduct, customerStats] = await Promise.all([
        reportsAPI.getDailyRevenue(params),
        reportsAPI.getWeeklyRevenue(params),
        reportsAPI.getMonthlyRevenue(params),
        reportsAPI.getWeightByProduct(params),
        reportsAPI.getCustomerStats()
      ]);

      setReports({
        dailyRevenue: dailyRevenue.data,
        weeklyRevenue: weeklyRevenue.data,
        monthlyRevenue: monthlyRevenue.data,
        weightByProduct: weightByProduct.data,
        customerStats: customerStats.data
      });
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (type) => {
    try {
      const response = await adminAPI.exportPayments({ 
        format: 'csv',
        startDate: dateRange.startDate,
        endDate: dateRange.endDate
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${type}-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  const getChartData = (reportType) => {
    const report = reports[reportType];
    if (!report || !report.data) return null;

    return {
      labels: report.data.map(item => {
        if (reportType === 'dailyRevenue') return `${item._id.month}/${item._id.day}`;
        if (reportType === 'weeklyRevenue') return `Week ${item._id.week}`;
        if (reportType === 'monthlyRevenue') return `${item._id.month}/${item._id.year}`;
        return item._id;
      }),
      datasets: [
        {
          label: 'Revenue',
          data: report.data.map(item => item.totalAmount),
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.1
        }
      ]
    };
  };

  const getWeightChartData = () => {
    if (!reports.weightByProduct || !reports.weightByProduct.data) return null;

    return {
      labels: reports.weightByProduct.data.map(item => item._id),
      datasets: [
        {
          label: 'Weight (kg)',
          data: reports.weightByProduct.data.map(item => item.totalWeight),
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(139, 92, 246, 0.8)'
          ],
          borderWidth: 1
        }
      ]
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Revenue Trend'
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-navy-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-2">
            Comprehensive reports and analytics for business insights.
          </p>
        </div>

        {/* Date Range Filter */}
        <div className="bg-white rounded-lg shadow mb-6 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                className="input-field"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchAllReports}
                className="btn-primary w-full"
              >
                Update Reports
              </button>
            </div>
          </div>
        </div>

        {/* Report Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'daily', name: 'Daily Revenue', icon: Calendar },
                { id: 'weekly', name: 'Weekly Revenue', icon: BarChart3 },
                { id: 'monthly', name: 'Monthly Revenue', icon: TrendingUp },
                { id: 'products', name: 'Product Analysis', icon: Package },
                { id: 'customers', name: 'Customer Stats', icon: Users }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveReport(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeReport === tab.id
                      ? 'border-navy-500 text-navy-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <tab.icon className="h-4 w-4 mr-2" />
                    {tab.name}
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Report Content */}
        <div className="space-y-6">
          {/* Revenue Reports */}
          {['daily', 'weekly', 'monthly'].includes(activeReport) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {activeReport === 'daily' && 'Daily Revenue'}
                    {activeReport === 'weekly' && 'Weekly Revenue'}
                    {activeReport === 'monthly' && 'Monthly Revenue'}
                  </h2>
                  <button
                    onClick={() => handleExport('revenue')}
                    className="btn-secondary flex items-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </button>
                </div>
                <div className="h-64">
                  {getChartData(`${activeReport}Revenue`) && (
                    <Line data={getChartData(`${activeReport}Revenue`)} options={chartOptions} />
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Revenue:</span>
                    <span className="font-semibold">
                      {formatCurrency(reports[`${activeReport}Revenue`]?.totalRevenue || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Payments:</span>
                    <span className="font-semibold">
                      {reports[`${activeReport}Revenue`]?.totalPayments || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average per Payment:</span>
                    <span className="font-semibold">
                      {formatCurrency(
                        reports[`${activeReport}Revenue`]?.totalPayments > 0 
                          ? (reports[`${activeReport}Revenue`]?.totalRevenue || 0) / reports[`${activeReport}Revenue`]?.totalPayments
                          : 0
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Product Analysis */}
          {activeReport === 'products' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Weight by Product Type</h2>
                  <button
                    onClick={() => handleExport('inventory')}
                    className="btn-secondary flex items-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </button>
                </div>
                <div className="h-64">
                  {getWeightChartData() && (
                    <Doughnut data={getWeightChartData()} options={{
                      responsive: true,
                      plugins: {
                        legend: {
                          position: 'bottom',
                        }
                      }
                    }} />
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Product Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Weight:</span>
                    <span className="font-semibold">
                      {reports.weightByProduct?.totalWeight || 0} kg
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Value:</span>
                    <span className="font-semibold">
                      {formatCurrency(reports.weightByProduct?.totalValue || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Items:</span>
                    <span className="font-semibold">
                      {reports.weightByProduct?.totalItems || 0}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-3">By Product Type</h3>
                  <div className="space-y-2">
                    {reports.weightByProduct?.data?.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600 capitalize">{item._id}:</span>
                        <span className="font-medium">{item.totalWeight} kg</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Customer Stats */}
          {activeReport === 'customers' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Overview</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Customers:</span>
                    <span className="font-semibold">
                      {reports.customerStats?.summary?.totalCustomers || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Customers:</span>
                    <span className="font-semibold">
                      {reports.customerStats?.summary?.activeCustomers || 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Inventory Value:</span>
                    <span className="font-semibold">
                      {formatCurrency(reports.customerStats?.summary?.totalInventoryValue || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Paid:</span>
                    <span className="font-semibold">
                      {formatCurrency(reports.customerStats?.summary?.totalPaid || 0)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Customers</h2>
                <div className="space-y-3">
                  {reports.customerStats?.customers?.slice(0, 5).map((customer, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <div>
                        <p className="font-medium text-gray-900">{customer.name}</p>
                        <p className="text-sm text-gray-500">{customer.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">{formatCurrency(customer.totalValue)}</p>
                        <p className="text-sm text-gray-500">{customer.inventoryCount} items</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Export Options */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Export Data</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => handleExport('payments')}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Export Payments</span>
            </button>
            <button
              onClick={() => handleExport('inventory')}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <Package className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Export Inventory</span>
            </button>
            <button
              onClick={() => handleExport('customers')}
              className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <Users className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-gray-900">Export Customers</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
