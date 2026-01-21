import { useState } from 'react';
import { Search, Calendar, Download, Plus, TrendingUp, TrendingDown, DollarSign, Target } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AddCostModal } from './AddCostModal';

interface MarketingData {
  source: string;
  leads: number;
  appointments: number;
  costPerLead: number;
  costPerAppointment: number;
  totalCost: number;
  roi: number;
}

export function ReportsView() {
  const [showAddCostModal, setShowAddCostModal] = useState(false);
  const [dateRange, setDateRange] = useState('01/07/2026 - 01/21/2026');
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedLeadType, setSelectedLeadType] = useState('all');

  const marketingData: MarketingData[] = [
    {
      source: 'Facebook Ads',
      leads: 38,
      appointments: 35,
      costPerLead: 52.63,
      costPerAppointment: 57.14,
      totalCost: 2000,
      roi: 145,
    },
    {
      source: 'Google Ads',
      leads: 112,
      appointments: 93,
      costPerLead: 35.71,
      costPerAppointment: 43.01,
      totalCost: 4000,
      roi: 210,
    },
    {
      source: 'GLSA',
      leads: 24,
      appointments: 24,
      costPerLead: 41.67,
      costPerAppointment: 41.67,
      totalCost: 1000,
      roi: 125,
    },
    {
      source: 'Referral',
      leads: 69,
      appointments: 63,
      costPerLead: 0,
      costPerAppointment: 0,
      totalCost: 0,
      roi: 0,
    },
    {
      source: 'SEO',
      leads: 1858,
      appointments: 1600,
      costPerLead: 2.69,
      costPerAppointment: 3.13,
      totalCost: 5000,
      roi: 450,
    },
    {
      source: 'Social Media',
      leads: 0,
      appointments: 0,
      costPerLead: 0,
      costPerAppointment: 0,
      totalCost: 0,
      roi: 0,
    },
    {
      source: 'Thumbtack',
      leads: 69,
      appointments: 69,
      costPerLead: 43.48,
      costPerAppointment: 43.48,
      totalCost: 3000,
      roi: 165,
    },
  ];

  const totals = marketingData.reduce(
    (acc, item) => ({
      leads: acc.leads + item.leads,
      appointments: acc.appointments + item.appointments,
      totalCost: acc.totalCost + item.totalCost,
    }),
    { leads: 0, appointments: 0, totalCost: 0 }
  );

  const performanceData = [
    { month: 'Jul', leads: 280, appointments: 245, revenue: 34000 },
    { month: 'Aug', leads: 320, appointments: 290, revenue: 42000 },
    { month: 'Sep', leads: 290, appointments: 260, revenue: 38000 },
    { month: 'Oct', leads: 350, appointments: 310, revenue: 48000 },
    { month: 'Nov', leads: 380, appointments: 340, revenue: 52000 },
    { month: 'Dec', leads: 420, appointments: 380, revenue: 61000 },
    { month: 'Jan', leads: 450, appointments: 400, revenue: 68000 },
  ];

  const sourceDistribution = marketingData
    .filter(item => item.leads > 0)
    .map(item => ({
      name: item.source,
      value: item.leads,
    }));

  const COLORS = ['#06b6d4', '#0e7490', '#22d3ee', '#164e63', '#67e8f9', '#083344'];

  const stats = [
    {
      label: 'Total Leads',
      value: totals.leads.toLocaleString(),
      change: '+12.5%',
      positive: true,
      icon: Target,
      color: 'bg-cyan-500',
    },
    {
      label: 'Total Appointments',
      value: totals.appointments.toLocaleString(),
      change: '+8.2%',
      positive: true,
      icon: Calendar,
      color: 'bg-blue-500',
    },
    {
      label: 'Marketing Spend',
      value: `$${totals.totalCost.toLocaleString()}`,
      change: '+15.3%',
      positive: false,
      icon: DollarSign,
      color: 'bg-purple-500',
    },
    {
      label: 'Avg Cost Per Lead',
      value: `$${(totals.totalCost / totals.leads).toFixed(2)}`,
      change: '-5.1%',
      positive: true,
      icon: TrendingDown,
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Marketing Reports</h1>
            <p className="text-gray-500 mt-1">Track and analyze your marketing performance</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddCostModal(true)}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              <span>Add Cost</span>
            </button>
            <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <Download size={20} />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px] max-w-xs relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search sources..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white"
            >
              <option value="all">All Sources</option>
              <option value="facebook">Facebook Ads</option>
              <option value="google">Google Ads</option>
              <option value="seo">SEO</option>
              <option value="referral">Referral</option>
            </select>
            <select
              value={selectedLeadType}
              onChange={(e) => setSelectedLeadType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white"
            >
              <option value="all">All Lead Types</option>
              <option value="qualified">Qualified</option>
              <option value="unqualified">Unqualified</option>
            </select>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-colors">
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-semibold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
              <div className="flex items-center gap-1">
                {stat.positive ? (
                  <TrendingUp size={16} className="text-green-600" />
                ) : (
                  <TrendingDown size={16} className="text-red-600" />
                )}
                <span className={`text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last period</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Performance Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Performance Trend</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Leads</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Appointments</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line type="monotone" dataKey="leads" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="appointments" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Source Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Lead Sources</h2>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sourceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sourceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {sourceDistribution.slice(0, 4).map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marketing Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Marketing Expense Details</h2>
          <p className="text-sm text-gray-500 mt-1">{dateRange}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Leads
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Appointments
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Cost Per Lead
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Cost Per Appointment
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Total Cost
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  ROI
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {marketingData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-medium text-gray-900">{item.source}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">{item.leads}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">{item.appointments}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">
                      {item.costPerLead > 0 ? `$${item.costPerLead.toFixed(2)}` : '—'}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">
                      {item.costPerAppointment > 0 ? `$${item.costPerAppointment.toFixed(2)}` : '—'}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-medium text-gray-900">
                      {item.totalCost > 0 ? `$${item.totalCost.toLocaleString()}` : '—'}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.roi > 0 ? (
                      <div className="flex items-center gap-1">
                        <TrendingUp size={16} className="text-green-600" />
                        <span className="text-sm font-medium text-green-600">{item.roi}%</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-semibold">
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">Grand Total</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">{totals.leads}</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">{totals.appointments}</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">—</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">—</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">${totals.totalCost.toLocaleString()}</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <p className="text-sm text-gray-900">—</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Cost Modal */}
      {showAddCostModal && <AddCostModal onClose={() => setShowAddCostModal(false)} />}
    </div>
  );
}
