import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { LeadsView } from './components/LeadsView';
import { LeadDetailView } from './components/LeadDetailView';
import { ReportsView } from './components/ReportsView';
import { CalendarView } from './components/CalendarView';
import { DocumentsView } from './components/DocumentsView';

export type View = 'dashboard' | 'leads' | 'lead-detail' | 'reports' | 'calendar' | 'documents';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    if (view !== 'lead-detail') {
      setSelectedLeadId(null);
    }
  };

  const handleLeadSelect = (leadId: string) => {
    setSelectedLeadId(leadId);
    setCurrentView('lead-detail');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentView={currentView} onViewChange={handleViewChange} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'leads' && <LeadsView onLeadSelect={handleLeadSelect} />}
          {currentView === 'lead-detail' && selectedLeadId && (
            <LeadDetailView leadId={selectedLeadId} onBack={() => setCurrentView('leads')} />
          )}
          {currentView === 'reports' && <ReportsView />}
          {currentView === 'calendar' && <CalendarView />}
          {currentView === 'documents' && <DocumentsView />}
        </main>
      </div>
    </div>
  );
}