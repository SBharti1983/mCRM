import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { AgentDashboard } from './components/AgentDashboard';
import { Deals } from './components/Deals';
import { LeadDetailDrawer } from './components/LeadDetailDrawer';
import { Leads } from './components/Leads';
import { ActivityPage } from './components/ActivityPage';
import { CalendarPage } from './components/CalendarPage';
import { OmnichannelInbox } from './components/OmnichannelInbox';
import { MobileQuickActions } from './components/MobileQuickActions';
import { AgentSettingsModal } from './components/AgentSettingsModal';
import { AICommandPalette } from './components/AICommandPalette';
import { AiVoiceNoteModal } from './components/AiVoiceNoteModal';
import { AddLeadModal } from './components/AddLeadModal';
import { CameraModal } from './components/CameraModal';
import { PropertyShowcaseModal } from './components/PropertyShowcaseModal';
import { ScheduleMeetingModal } from './components/ScheduleMeetingModal';
import { InstantFollowUpLoggingModal } from './components/InstantFollowUpLoggingModal';
import { AiCopilotGuidedDayModal } from './components/AiCopilotGuidedDayModal';

// Dedicated Mobile Responsive Components (m-prefix)
import { MHeader } from './components/mobile/mHeader';
import { MBottomNav } from './components/mobile/mBottomNav';
import { MSidebarDrawer } from './components/mobile/mSidebarDrawer';
import { MAgentDashboard } from './components/mobile/mAgentDashboard';
import { MPipelineBoard } from './components/mobile/mPipelineBoard';
import { MActivityPage } from './components/mobile/mActivityPage';
import { MFloatingActionButton } from './components/mobile/mFloatingActionButton';

import { MOCK_KPIS, MOCK_STAGES, MOCK_LEADS, MOCK_ACTIVITIES } from './data/mockData';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLead, setSelectedLead] = useState(null);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isVoiceNoteOpen, setIsVoiceNoteOpen] = useState(false);
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [isInstantLoggingOpen, setIsInstantLoggingOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  // 3 Theme Options: 'system' | 'dark' | 'light'
  const [themeMode, setThemeMode] = useState('system');
  const [resolvedTheme, setResolvedTheme] = useState('dark');
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [forceMobileView, setForceMobileView] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Global Keyboard Listener for Cmd+K / Ctrl+K & Cmd+\ / Ctrl+\
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
        e.preventDefault();
        setIsSidebarCollapsed(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Screen size detection
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth <= 768;
      setIsMobileDevice(isMobile);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // System theme mode listener
  useEffect(() => {
    const applyTheme = () => {
      document.documentElement.setAttribute('data-theme', themeMode);
      setResolvedTheme(themeMode);
    };

    applyTheme();
  }, [themeMode]);

  const isMobileLayout = isMobileDevice || forceMobileView;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--surface)' }}>
      {/* MOBILE RESPONSIVE LAYOUT ENGINE (m-prefix views) */}
      {isMobileLayout ? (
        <div style={{
          maxWidth: forceMobileView ? '430px' : '100%',
          margin: forceMobileView ? '20px auto' : '0 auto',
          minHeight: '100vh',
          backgroundColor: 'var(--surface)',
          border: forceMobileView ? '1px solid var(--border)' : 'none',
          borderRadius: forceMobileView ? '24px' : '0',
          overflowY: forceMobileView ? 'auto' : 'visible',
          maxHeight: forceMobileView ? '90vh' : 'none',
          WebkitOverflowScrolling: 'touch',
          boxShadow: forceMobileView ? '0 20px 50px rgba(0,0,0,0.3)' : 'none',
          position: 'relative'
        }}>
          {/* Mobile Header (MHeader.jsx with compact AI search bar & user profile avatar) */}
          <MHeader
            onOpenQuickActions={() => setIsQuickActionsOpen(true)}
            forceMobileView={forceMobileView}
            onToggleMobileView={() => setForceMobileView(false)}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />

          {/* Mobile Main Canvas (Full Rich CRM Experience with 100% Page Information & Mobile Responsiveness) */}
          <main style={{ padding: '12px 10px', paddingBottom: '90px' }}>
            {activeTab === 'dashboard' && (
              <AgentDashboard
                kpis={MOCK_KPIS}
                leads={MOCK_LEADS}
                selectedLead={selectedLead}
                onSelectLead={setSelectedLead}
                onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                onOpenVoiceNotes={() => setIsVoiceNoteOpen(true)}
                onOpenCopilot={() => setIsCopilotOpen(true)}
              />
            )}

            {activeTab === 'pipeline' && (
              <Deals
                stages={MOCK_STAGES}
                leads={MOCK_LEADS}
                onSelectLead={setSelectedLead}
              />
            )}

            {(activeTab === 'leads' || activeTab === 'nurture_leads' || activeTab === 'lost_leads') && (
              <Leads
                leads={MOCK_LEADS}
                onSelectLead={setSelectedLead}
                onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                viewType={activeTab === 'nurture_leads' ? 'nurture' : activeTab === 'lost_leads' ? 'lost' : 'all'}
              />
            )}

            {(activeTab === 'inbox' || activeTab === 'call_logs') && (
              <OmnichannelInbox
                onSelectLead={setSelectedLead}
              />
            )}

            {(activeTab === 'calendar' || activeTab === 'followups' || activeTab === 'site_visits') && (
              <CalendarPage
                onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                onSelectLead={setSelectedLead}
              />
            )}

            {(activeTab === 'activity' || activeTab === 'academy') && (
              <ActivityPage
                activities={MOCK_ACTIVITIES}
                onOpenQuickActions={() => setIsQuickActionsOpen(true)}
              />
            )}

            {(activeTab === 'inventory' || activeTab === 'projects') && (
              <Deals
                stages={MOCK_STAGES}
                leads={MOCK_LEADS}
                onSelectLead={setSelectedLead}
              />
            )}
          </main>

          {/* Mobile Bottom Navigation Bar (mBottomNav.jsx) */}
          <MBottomNav
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onToggleMobileSidebar={() => setIsMobileSidebarOpen(prev => !prev)}
          />
        </div>
      ) : (
        /* DESKTOP WORKSPACE LAYOUT (270px / 72px Collapsible) */
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          {/* Collapsible Sidebar */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenSettings={() => setIsSettingsOpen(true)}
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          />

          {/* Main Container Layout (Synchronized Margin Transition) */}
          <div style={{
            marginLeft: isSidebarCollapsed ? '72px' : 'var(--sidebar-width)',
            transition: 'margin-left 240ms cubic-bezier(0.16, 1, 0.3, 1)',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minWidth: 0
          }}>
            {/* Sticky Topbar Header */}
            <Header
              themeMode={themeMode}
              setThemeMode={setThemeMode}
              resolvedTheme={resolvedTheme}
              onOpenQuickActions={() => setIsQuickActionsOpen(true)}
              forceMobileView={forceMobileView}
              onToggleMobileView={() => setForceMobileView(!forceMobileView)}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
              onOpenVoiceNotes={() => setIsVoiceNoteOpen(true)}
              isSidebarCollapsed={isSidebarCollapsed}
              onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />

            {/* 1440px Centered Canvas Content Area */}
            <main style={{
              flex: 1,
              padding: 'var(--space-6)',
              maxWidth: '1440px',
              width: '100%',
              margin: '0 auto'
            }}>
              {activeTab === 'dashboard' && (
                <AgentDashboard
                  kpis={MOCK_KPIS}
                  leads={MOCK_LEADS}
                  selectedLead={selectedLead}
                  onSelectLead={setSelectedLead}
                  onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                  onOpenVoiceNotes={() => setIsVoiceNoteOpen(true)}
                  onOpenCopilot={() => setIsCopilotOpen(true)}
                />
              )}

              {activeTab === 'pipeline' && (
                <Deals
                  stages={MOCK_STAGES}
                  leads={MOCK_LEADS}
                  onSelectLead={setSelectedLead}
                />
              )}

              {(activeTab === 'leads' || activeTab === 'nurture_leads' || activeTab === 'lost_leads') && (
                <Leads
                  leads={MOCK_LEADS}
                  onSelectLead={setSelectedLead}
                  onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                  viewType={activeTab === 'nurture_leads' ? 'nurture' : activeTab === 'lost_leads' ? 'lost' : 'all'}
                />
              )}

              {activeTab === 'inbox' && (
                <OmnichannelInbox
                  onSelectLead={setSelectedLead}
                />
              )}

              {activeTab === 'call_logs' && (
                <OmnichannelInbox
                  onSelectLead={setSelectedLead}
                />
              )}

              {(activeTab === 'calendar' || activeTab === 'followups' || activeTab === 'site_visits') && (
                <CalendarPage
                  onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                  onSelectLead={setSelectedLead}
                />
              )}

              {(activeTab === 'activity' || activeTab === 'academy') && (
                <ActivityPage
                  activities={MOCK_ACTIVITIES}
                  onOpenQuickActions={() => setIsQuickActionsOpen(true)}
                />
              )}

              {(activeTab === 'inventory' || activeTab === 'projects') && (
                <Deals
                  stages={MOCK_STAGES}
                  leads={MOCK_LEADS}
                  onSelectLead={setSelectedLead}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Mobile Slide-Over Sidebar Drawer (Triggered on 'More' tap) */}
      <MSidebarDrawer
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Lead Detail Slide-over Drawer */}
      <LeadDetailDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onOpenQuickActions={() => setIsQuickActionsOpen(true)}
      />

      {/* Mobile Quick Actions Sheet Modal */}
      <MobileQuickActions
        isOpen={isQuickActionsOpen}
        onClose={() => setIsQuickActionsOpen(false)}
        selectedLead={selectedLead || MOCK_LEADS[0]}
        onOpenInstantLogging={() => setIsInstantLoggingOpen(true)}
      />

      {/* Agent & System Settings Modal (containing Theme & AI preferences) */}
      <AgentSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        resolvedTheme={resolvedTheme}
      />

      {/* Floating AI Command Palette (Ctrl+K / Cmd+K) */}
      <AICommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectLead={setSelectedLead}
        setActiveTab={setActiveTab}
      />

      {/* 1-Click AI Site Visit Voice Note Recorder & Summarizer Modal */}
      <AiVoiceNoteModal
        isOpen={isVoiceNoteOpen}
        onClose={() => setIsVoiceNoteOpen(false)}
        leadName={selectedLead?.name || 'Rohan Verma'}
      />

      {/* Add New Lead Modal */}
      <AddLeadModal
        isOpen={isAddLeadModalOpen}
        onClose={() => setIsAddLeadModalOpen(false)}
      />

      {/* Property Site Camera & Document Scanner Modal */}
      <CameraModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
      />

      {/* Property Showcase & Pitchbook Modal */}
      <PropertyShowcaseModal
        isOpen={isPropertyModalOpen}
        onClose={() => setIsPropertyModalOpen(false)}
      />

      {/* Schedule Client Meeting Modal */}
      <ScheduleMeetingModal
        isOpen={isMeetingModalOpen}
        onClose={() => setIsMeetingModalOpen(false)}
      />

      {/* Sub-10s Instant Post-Call Outcome Logging Modal */}
      <InstantFollowUpLoggingModal
        isOpen={isInstantLoggingOpen}
        onClose={() => setIsInstantLoggingOpen(false)}
        selectedLead={selectedLead || MOCK_LEADS[0]}
      />

      {/* AI Copilot Guided Day Workflow Modal */}
      <AiCopilotGuidedDayModal
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
      />

      {/* Persistent Floating Quick Action Button (+) */}
      <MFloatingActionButton
        forceMobileView={forceMobileView}
        onCall={() => setIsInstantLoggingOpen(true)}
        onVoiceNote={() => setIsVoiceNoteOpen(true)}
        onNewLead={() => setIsAddLeadModalOpen(true)}
        onCamera={() => setIsCameraModalOpen(true)}
        onProperty={() => setIsPropertyModalOpen(true)}
        onMeeting={() => setIsMeetingModalOpen(true)}
      />
    </div>
  );
}

export default App;
// HMR force update: Topbar grouping & micro-interactions active
