import { ArrowLeft, Mail, Phone, MapPin, Calendar, DollarSign, User, Building, Tag, Clock, MessageSquare, FileText, Edit, Trash2, MoreVertical } from 'lucide-react';

interface LeadDetailViewProps {
  leadId: string;
  onBack: () => void;
}

interface Activity {
  id: string;
  type: 'email' | 'call' | 'meeting' | 'note';
  title: string;
  description: string;
  timestamp: string;
  user: string;
}

export function LeadDetailView({ leadId, onBack }: LeadDetailViewProps) {
  // Mock data - in a real app, this would be fetched based on leadId
  const lead = {
    id: leadId,
    name: 'David Evans',
    email: 'david.evans@techinnovations.com',
    company: 'Tech Innovations Inc.',
    phone: '+1 (555) 123-4567',
    status: 'Qualified',
    value: '$15,000',
    source: 'Website',
    date: '2026-01-19',
    assignedTo: 'Alex Pearson',
    location: 'San Francisco, CA',
    website: 'www.techinnovations.com',
    industry: 'Technology',
    employees: '50-200',
    tags: ['Enterprise', 'High Priority', 'Q1 Target'],
    description: 'Tech Innovations is looking to upgrade their current CRM system and implement automation for their sales process. They have a team of 120 employees and are growing rapidly.',
  };

  const activities: Activity[] = [
    {
      id: '1',
      type: 'email',
      title: 'Sent proposal email',
      description: 'Sent detailed proposal with pricing and implementation timeline',
      timestamp: '2026-01-19 10:30 AM',
      user: 'Alex Pearson',
    },
    {
      id: '2',
      type: 'call',
      title: 'Discovery call completed',
      description: 'Discussed current pain points and requirements. They need integration with their existing tools.',
      timestamp: '2026-01-18 2:00 PM',
      user: 'Alex Pearson',
    },
    {
      id: '3',
      type: 'meeting',
      title: 'Demo scheduled',
      description: 'Scheduled product demo for January 22nd at 3:00 PM',
      timestamp: '2026-01-17 4:15 PM',
      user: 'Alex Pearson',
    },
    {
      id: '4',
      type: 'note',
      title: 'Initial contact made',
      description: 'Lead came through website contact form. Interested in learning more about our enterprise solutions.',
      timestamp: '2026-01-16 9:00 AM',
      user: 'System',
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'email':
        return <Mail size={16} className="text-blue-600" />;
      case 'call':
        return <Phone size={16} className="text-green-600" />;
      case 'meeting':
        return <Calendar size={16} className="text-purple-600" />;
      case 'note':
        return <FileText size={16} className="text-gray-600" />;
      default:
        return <MessageSquare size={16} className="text-gray-600" />;
    }
  };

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
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back to Leads</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Lead Header Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-medium">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-900 mb-1">{lead.name}</h1>
                  <p className="text-gray-600 flex items-center gap-2">
                    <Building size={16} />
                    {lead.company}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit size={20} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Trash2 size={20} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mail size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <a href={`mailto:${lead.email}`} className="text-sm text-gray-900 hover:text-cyan-600">
                    {lead.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Phone size={18} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <a href={`tel:${lead.phone}`} className="text-sm text-gray-900 hover:text-cyan-600">
                    {lead.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <MapPin size={18} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm text-gray-900">{lead.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Building size={18} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Website</p>
                  <a href={`https://${lead.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-900 hover:text-cyan-600">
                    {lead.website}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{lead.description}</p>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Activity Timeline</h2>
              <button className="text-sm text-cyan-600 hover:text-cyan-700 font-medium">
                View All
              </button>
            </div>
            <div className="space-y-6">
              {activities.map((activity, index) => (
                <div key={activity.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="p-2 bg-gray-50 rounded-lg border border-gray-200">
                      {getActivityIcon(activity.type)}
                    </div>
                    {index < activities.length - 1 && (
                      <div className="w-px h-full bg-gray-200 mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-sm font-medium text-gray-900">{activity.title}</h3>
                      <span className="text-xs text-gray-500">{activity.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                    <p className="text-xs text-gray-500">by {activity.user}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
              Add Activity
            </button>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Mail size={18} />
                <span>Send Email</span>
              </button>
              <button className="w-full border border-gray-300 hover:bg-gray-50 py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Phone size={18} />
                <span>Make Call</span>
              </button>
              <button className="w-full border border-gray-300 hover:bg-gray-50 py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Calendar size={18} />
                <span>Schedule Meeting</span>
              </button>
            </div>
          </div>

          {/* Lead Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Lead Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Deal Value</p>
                <p className="text-lg font-semibold text-gray-900">{lead.value}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Lead Source</p>
                <p className="text-sm text-gray-900">{lead.source}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Created Date</p>
                <p className="text-sm text-gray-900">{new Date(lead.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Assigned To</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {lead.assignedTo.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-900">{lead.assignedTo}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Industry</p>
                <p className="text-sm text-gray-900">{lead.industry}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Company Size</p>
                <p className="text-sm text-gray-900">{lead.employees} employees</p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {lead.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-full text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
              <button className="px-3 py-1 border border-dashed border-gray-300 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                + Add Tag
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
            <textarea
              placeholder="Add a note about this lead..."
              className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              rows={4}
            />
            <button className="w-full mt-2 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition-colors text-sm font-medium">
              Save Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
