import { useState } from 'react';
import { Search, Filter, Download, Plus, ChevronDown, MoreVertical, Mail, Phone, Calendar } from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  value: string;
  source: string;
  date: string;
  assignedTo: string;
}

interface LeadsViewProps {
  onLeadSelect: (leadId: string) => void;
}

export function LeadsView({ onLeadSelect }: LeadsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const leads: Lead[] = [
    {
      id: '1',
      name: 'David Evans',
      email: 'david.evans@techinnovations.com',
      company: 'Tech Innovations Inc.',
      phone: '+1 (555) 123-4567',
      status: 'New',
      value: '$15,000',
      source: 'Website',
      date: '2026-01-19',
      assignedTo: 'Alex Pearson',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@digitalsolutions.com',
      company: 'Digital Solutions Ltd.',
      phone: '+1 (555) 234-5678',
      status: 'Qualified',
      value: '$12,000',
      source: 'Referral',
      date: '2026-01-18',
      assignedTo: 'Sarah Chen',
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'mbrown@cloudservices.io',
      company: 'Cloud Services Co.',
      phone: '+1 (555) 345-6789',
      status: 'Proposal',
      value: '$28,000',
      source: 'LinkedIn',
      date: '2026-01-17',
      assignedTo: 'Mike Anderson',
    },
    {
      id: '4',
      name: 'Emily Stewart',
      email: 'emily.stewart@datasystems.com',
      company: 'Data Systems Corp.',
      phone: '+1 (555) 456-7890',
      status: 'Negotiation',
      value: '$45,000',
      source: 'Cold Call',
      date: '2026-01-16',
      assignedTo: 'Emily Davis',
    },
    {
      id: '5',
      name: 'Robert Thompson',
      email: 'robert.t@aiventures.ai',
      company: 'AI Ventures LLC',
      phone: '+1 (555) 567-8901',
      status: 'Qualified',
      value: '$32,000',
      source: 'Email Campaign',
      date: '2026-01-15',
      assignedTo: 'Tom Wilson',
    },
    {
      id: '6',
      name: 'Jessica Martinez',
      email: 'jmartinez@startuptech.com',
      company: 'StartupTech Inc.',
      phone: '+1 (555) 678-9012',
      status: 'Contacted',
      value: '$8,500',
      source: 'Website',
      date: '2026-01-14',
      assignedTo: 'Alex Pearson',
    },
    {
      id: '7',
      name: 'Christopher Lee',
      email: 'chris.lee@enterprise.com',
      company: 'Enterprise Solutions',
      phone: '+1 (555) 789-0123',
      status: 'Closed Won',
      value: '$55,000',
      source: 'Referral',
      date: '2026-01-13',
      assignedTo: 'Sarah Chen',
    },
    {
      id: '8',
      name: 'Amanda Wilson',
      email: 'awilson@smartsystems.com',
      company: 'Smart Systems Ltd.',
      phone: '+1 (555) 890-1234',
      status: 'New',
      value: '$19,500',
      source: 'Trade Show',
      date: '2026-01-12',
      assignedTo: 'Mike Anderson',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Contacted':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Qualified':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Proposal':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Negotiation':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Closed Won':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Closed Lost':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || lead.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Leads</h1>
            <p className="text-gray-500 mt-1">Manage and track your sales leads</p>
          </div>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <Plus size={20} />
            <span>Add Lead</span>
          </button>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-4">
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white"
            >
              <option value="all">All Status</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Proposal">Proposal</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 transition-colors">
              <Filter size={20} />
              <span>More Filters</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 transition-colors">
              <Download size={20} />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Total Leads</p>
          <p className="text-3xl font-semibold text-gray-900">{leads.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">New This Week</p>
          <p className="text-3xl font-semibold text-gray-900">12</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Qualified</p>
          <p className="text-3xl font-semibold text-gray-900">24</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Conversion Rate</p>
          <p className="text-3xl font-semibold text-gray-900">6.4%</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => onLeadSelect(lead.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                        <p className="text-xs text-gray-500">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">{lead.company}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = `mailto:${lead.email}`;
                        }}
                      >
                        <Mail size={16} className="text-gray-500" />
                      </button>
                      <button
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = `tel:${lead.phone}`;
                        }}
                      >
                        <Phone size={16} className="text-gray-500" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-medium text-gray-900">{lead.value}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-600">{lead.source}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">{lead.assignedTo}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                    <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                      <MoreVertical size={16} className="text-gray-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing <span className="font-medium">{filteredLeads.length}</span> of <span className="font-medium">{leads.length}</span> leads
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
