import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, RefreshCw, X, Check } from 'lucide-react';
import { CreateEstimateModal } from './CreateEstimateModal';
import { CreateTemplateModal } from './CreateTemplateModal';

interface Estimate {
  id: string;
  estimateNumber: string;
  customerName: string;
  customerId: string;
  totalAmount: number;
  created: string;
  mailSent: boolean;
}

interface Template {
  id: string;
  title: string;
  status: 'ACTIVE' | 'INACTIVE';
  subjectArea: string;
  analysis: string;
}

export function DocumentsView() {
  const [activeTab, setActiveTab] = useState<'estimates' | 'templates'>('estimates');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateEstimateModal, setShowCreateEstimateModal] = useState(false);
  const [showCreateTemplateModal, setShowCreateTemplateModal] = useState(false);

  const estimates: Estimate[] = [
    {
      id: '1',
      estimateNumber: 'E-00027',
      customerName: 'Kimberly Burns',
      customerId: '#79378',
      totalAmount: 6230.00,
      created: '12/02/2025',
      mailSent: false,
    },
    {
      id: '2',
      estimateNumber: 'E-00026',
      customerName: 'Neom Gomberg',
      customerId: '#76021',
      totalAmount: 5980.00,
      created: '12/02/2025',
      mailSent: false,
    },
    {
      id: '3',
      estimateNumber: 'E-00025',
      customerName: 'Neom Gomberg',
      customerId: '#76021',
      totalAmount: 5980.00,
      created: '11/21/2025',
      mailSent: false,
    },
    {
      id: '4',
      estimateNumber: 'E-00024',
      customerName: 'Tom Patterson',
      customerId: '#79327',
      totalAmount: 15780.00,
      created: '11/13/2025',
      mailSent: false,
    },
    {
      id: '5',
      estimateNumber: 'E-00023',
      customerName: 'Pamela Gutman',
      customerId: '#79335',
      totalAmount: 5940.00,
      created: '11/12/2025',
      mailSent: false,
    },
    {
      id: '6',
      estimateNumber: 'E-00021',
      customerName: 'Frank Cardani',
      customerId: '#79317',
      totalAmount: 1150.00,
      created: '11/10/2025',
      mailSent: false,
    },
    {
      id: '7',
      estimateNumber: 'E-00018',
      customerName: 'Steve Rogers',
      customerId: '#71126',
      totalAmount: 1000.00,
      created: '10/23/2025',
      mailSent: false,
    },
    {
      id: '8',
      estimateNumber: 'E-00017',
      customerName: 'Manoj',
      customerId: '#79051',
      totalAmount: 100.00,
      created: '10/14/2025',
      mailSent: true,
    },
    {
      id: '9',
      estimateNumber: 'E-00016',
      customerName: 'Manoj',
      customerId: '#79050',
      totalAmount: 100.00,
      created: '10/03/2025',
      mailSent: true,
    },
    {
      id: '10',
      estimateNumber: 'E-0008',
      customerName: 'Manoj',
      customerId: '#79050',
      totalAmount: 300.00,
      created: '09/25/2025',
      mailSent: true,
    },
    {
      id: '11',
      estimateNumber: 'E-0007',
      customerName: 'Manoj',
      customerId: '#79050',
      totalAmount: 0.00,
      created: '09/22/2025',
      mailSent: false,
    },
    {
      id: '12',
      estimateNumber: 'E-0006',
      customerName: 'Sam',
      customerId: '#74007',
      totalAmount: 200.00,
      created: '09/19/2025',
      mailSent: true,
    },
  ];

  const templates: Template[] = [
    {
      id: '1',
      title: 'Exploratory Work: Waterproofing 1',
      status: 'ACTIVE',
      subjectArea: 'Backyard and Back Wall of the House',
      analysis: 'Our Senior Estimator who is a NY State Licensed Mold Abatement Supervisor inspected the subject residence on the morning of November 9, 2025. Customer reported water penetrations through various areas of the basement. There is the way to know the host of water/remain relevant and two rocks/no fenestration...',
    },
    {
      id: '2',
      title: 'French Drain',
      status: 'ACTIVE',
      subjectArea: 'French Drain',
      analysis: 'Two of our senior estimators and project managers inspected the Subject Area on the evening of November 8, 2025. Based on the report, the existing french drain does not have enough capacity to handle stormwater run. At recent times, the duration and volume of rain water their cause remains contain areas of...',
    },
    {
      id: '3',
      title: 'Exploratory Work: Mold Remediation 1',
      status: 'ACTIVE',
      subjectArea: '',
      analysis: 'Our Senior Estimator who is a NY State Licensed Mold Abatement Supervisor inspected the subject residence on the morning of November 9, 2025. Based upon visual observations made during the site visit (also known as black mold) in certain areas of the walls and the ceiling. This examination was non-thorough...',
    },
    {
      id: '4',
      title: 'Exploratory Work: Storm Drain Catch Basin',
      status: 'ACTIVE',
      subjectArea: 'Storm Drain Catch Basin',
      analysis: 'Our senior estimator and project manager inspected the Subject Area on the afternoon of November 8, 2025. Based on the information provided by the customer, the Subject Area and its surrounding areas have flooded during heavy rains. This information must lead to the conclusion that...',
    },
    {
      id: '5',
      title: 'Insulation: The insulation we use is environmentally friendly...',
      status: 'ACTIVE',
      subjectArea: '',
      analysis: 'This insulation is made of environmentally friendly R13 re-resistant and needs a class 1 fire rating. It reduces uncontrolled airflow, provides thermal/moisture resistance and excellent sound absorbency. Our goal is to insulate your home in an effective way to improve the home\'s energy efficiency. Our insulation is 620A Certified and Contributes to a healthier indoor environment.',
    },
    {
      id: '6',
      title: 'Insulation: Basement Ceiling- (Spray foam)',
      status: 'ACTIVE',
      subjectArea: 'Basement Ceiling (approx. sq.ft)',
      analysis: 'Basement Ceiling is done 2x4 rafters and ready to take Closed Cell Spray Foam. We will use spray in Closed Cell Foam Insulation and seal 2x4 rafter studs to achieve an R value of 24.',
    },
    {
      id: '7',
      title: 'Insulation: Attic Rafters - (Spay foam)',
      status: 'ACTIVE',
      subjectArea: 'Attic Rafters: (Approx. 900 sq.ft)',
      analysis: 'NOTE: Attic floor is raised down with no old insulation to be removed. We will spray attic rafters with Closed Cell Foam insulation. As necessary, we shall spray the Subject Area with...',
    },
    {
      id: '8',
      title: 'Insulation: Optional Work (paint)- Ceiling',
      status: 'ACTIVE',
      subjectArea: '',
      analysis: 'Additional Work: After the compound has dried, we shall come back to sand and paint the area we have patched or the entire ceiling on your request, with your supplied paint. Option 1 Cost – Paint each entire quarted ceiling: $1200 Option 2 Cost – Paint each patched areas: $400',
    },
    {
      id: '9',
      title: 'Insulation: Optional Work (paint)- Wall',
      status: 'ACTIVE',
      subjectArea: '',
      analysis: 'Additional Work: After the compound has dried, we shall come back to sand and paint the area we have patched or the entire wall, based on your request, with your supplied paint. Option 1 Cost – Paint each entire wall: $800',
    },
  ];

  const filteredEstimates = estimates.filter(estimate =>
    estimate.estimateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    estimate.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    estimate.customerId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTemplates = templates.filter(template =>
    template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.subjectArea.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Documents</h1>
            <p className="text-gray-500 mt-1">Manage your estimates and templates</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('estimates')}
            className={`px-6 py-3 font-medium transition-colors relative ${
              activeTab === 'estimates'
                ? 'text-cyan-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Estimate List
            {activeTab === 'estimates' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-6 py-3 font-medium transition-colors relative ${
              activeTab === 'templates'
                ? 'text-cyan-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Templates
            {activeTab === 'templates' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"></div>
            )}
          </button>
        </div>
      </div>

      {/* Estimates View */}
      {activeTab === 'estimates' && (
        <div>
          {/* Search and Actions */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search estimates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowCreateEstimateModal(true)}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              <span>Create Estimate</span>
            </button>
          </div>

          {/* Estimates Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estimate #
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Lead Customer Name And ID
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total Amount
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Client Mail Sent
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredEstimates.map((estimate) => (
                    <tr key={estimate.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm font-medium text-cyan-600">{estimate.estimateNumber}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm text-gray-900">
                          {estimate.customerName} {estimate.customerId}
                        </p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm text-gray-900">
                          ${estimate.totalAmount.toFixed(2)}
                        </p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm text-gray-900">{estimate.created}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        {estimate.mailSent ? (
                          <div className="inline-flex items-center justify-center w-6 h-6 bg-green-100 rounded">
                            <Check size={16} className="text-green-600" />
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center w-6 h-6 bg-red-100 rounded">
                            <X size={16} className="text-red-600" />
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Edit">
                            <Edit size={16} className="text-gray-600" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Delete">
                            <Trash2 size={16} className="text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-500 text-center">
              Showing 1-12 of 12
            </div>
          </div>
        </div>
      )}

      {/* Templates View */}
      {activeTab === 'templates' && (
        <div>
          {/* Search and Actions */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
            <button className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
              <RefreshCw size={20} />
              <span>Refresh</span>
            </button>
            <button
              onClick={() => setShowCreateTemplateModal(true)}
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              <span>Create New Template</span>
            </button>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-900 flex-1 pr-2">
                    {template.title}
                  </h3>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                    {template.status}
                  </span>
                </div>

                {/* Subject Area */}
                {template.subjectArea && (
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Subject Area:</p>
                    <p className="text-sm text-gray-700">{template.subjectArea}</p>
                  </div>
                )}

                {/* Analysis */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Analysis:</p>
                  <p className="text-sm text-gray-700 line-clamp-4">{template.analysis}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                  <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    <Eye size={16} />
                    <span>View</span>
                  </button>
                  <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    <Edit size={16} />
                    <span>Edit</span>
                  </button>
                  <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      {showCreateEstimateModal && (
        <CreateEstimateModal onClose={() => setShowCreateEstimateModal(false)} />
      )}
      {showCreateTemplateModal && (
        <CreateTemplateModal onClose={() => setShowCreateTemplateModal(false)} />
      )}
    </div>
  );
}
