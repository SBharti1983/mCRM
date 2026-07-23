import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, ChevronLeft, ChevronRight, MapPin, User, Video, Phone, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';

export function CalendarPage({ onOpenQuickActions, onSelectLead }) {
  const [selectedDate, setSelectedDate] = useState('Today');
  const [activeView, setActiveView] = useState('week'); // 'day' | 'week' | 'month'

  const scheduleItems = [
    {
      id: 'evt-1',
      time: '09:30 AM - 10:30 AM',
      title: 'Private Walkthrough: Beverly Hills Sky Penthouse 12A',
      client: 'Rohan Verma',
      budget: '$4.5M (₹38 Cr)',
      location: '1042 Wilshire Blvd, Beverly Hills, CA',
      type: 'Site Visit',
      typeBg: '#EFF6FF',
      typeColor: '#2563EB',
      status: 'Confirmed',
      aiNote: 'AI Signal: Client viewed 3D tour 4 times last night.'
    },
    {
      id: 'evt-2',
      time: '11:45 AM - 12:30 PM',
      title: '3D Virtual Tour & Floor Plan Review: Malibu Ocean Villa',
      client: 'Aarav Mehta',
      budget: '$6.0M (₹50 Cr)',
      location: 'Virtual Zoom Room #408',
      type: 'Video Call',
      typeBg: '#F3E8FF',
      typeColor: '#8B5CF6',
      status: 'Confirmed',
      aiNote: 'AI Signal: High intent buyer. Send contract draft immediately after call.'
    },
    {
      id: 'evt-3',
      time: '02:00 PM - 03:00 PM',
      title: 'Counter-Offer NCC Contract Negotiation',
      client: 'Priya Sharma',
      budget: '$8.5M (₹65 Cr)',
      location: 'Zenexa VIP Lounge / Conference A',
      type: 'Contract Review',
      typeBg: '#FEF3C7',
      typeColor: '#D97706',
      status: 'High Priority',
      aiNote: 'AI Recommendation: Offer 2% closing credit to finalize deal today.'
    },
    {
      id: 'evt-4',
      time: '04:15 PM - 04:45 PM',
      title: 'Follow-up Call: Waterfront Estate Interest',
      client: 'Sophia Laurent',
      budget: '$10.0M (₹82 Cr)',
      location: 'Phone Call',
      type: 'Client Call',
      typeBg: '#ECFDF5',
      typeColor: '#059669',
      status: 'Scheduled',
      aiNote: 'AI Signal: Recommended sending video tour of Miami Palm Villa.'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%' }}>
      {/* 1. Page Header Bar */}
      <div className="calendar-header-banner" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 3.5vw, 24px)', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
            Agent Schedule & AI Appointments
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
            Sync client viewings, contract deadlines & AI-prioritized follow-up calls
          </p>
        </div>

        <div className="calendar-header-controls" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {/* View Mode Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px', padding: '2px' }}>
            <button
              onClick={() => setActiveView('day')}
              style={{ padding: '5px 12px', fontSize: '11px', fontWeight: 700, borderRadius: '4px', border: 'none', backgroundColor: activeView === 'day' ? '#EFF6FF' : 'transparent', color: activeView === 'day' ? '#2563EB' : 'var(--text-muted)', cursor: 'pointer' }}
            >
              Day
            </button>
            <button
              onClick={() => setActiveView('week')}
              style={{ padding: '5px 12px', fontSize: '11px', fontWeight: 700, borderRadius: '4px', border: 'none', backgroundColor: activeView === 'week' ? '#EFF6FF' : 'transparent', color: activeView === 'week' ? '#2563EB' : 'var(--text-muted)', cursor: 'pointer' }}
            >
              Week
            </button>
            <button
              onClick={() => setActiveView('month')}
              style={{ padding: '5px 12px', fontSize: '11px', fontWeight: 700, borderRadius: '4px', border: 'none', backgroundColor: activeView === 'month' ? '#EFF6FF' : 'transparent', color: activeView === 'month' ? '#2563EB' : 'var(--text-muted)', cursor: 'pointer' }}
            >
              Month
            </button>
          </div>

          <button
            onClick={onOpenQuickActions}
            className="btn btn-primary"
            style={{
              height: '38px',
              padding: '0 16px',
              fontSize: '12px',
              fontWeight: 700,
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #7C3AED 0%, #6366F1 100%)',
              color: '#FFFFFF',
              border: 'none',
              boxShadow: '0 4px 14px rgba(124, 58, 237, 0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Plus size={15} />
            <span>Schedule Site Visit</span>
          </button>
        </div>
      </div>

      {/* 2. Top Summary KPI Row */}
      <div className="calendar-kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
        <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>Today's Viewings</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>3 Confirmed</div>
        </div>
        <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>Pending Confirmations</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#F59E0B', marginTop: '2px' }}>2 Pending</div>
        </div>
        <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>AI Auto-Scheduled</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#2563EB', marginTop: '2px' }}>5 Follow-ups</div>
        </div>
        <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)' }}>Completed This Week</div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#10B981', marginTop: '2px' }}>8 Appointments</div>
        </div>
      </div>

      {/* 3. Schedule List Container */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {scheduleItems.map((item) => (
          <div
            key={item.id}
            style={{
              padding: '16px 18px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface-card)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
            className="card-hover"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, padding: '3px 10px', borderRadius: '9999px', backgroundColor: item.typeBg, color: item.typeColor }}>
                  {item.type}
                </span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={13} />
                  {item.time}
                </span>
              </div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle size={13} />
                {item.status}
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 4px 0' }}>
                {item.title}
              </h3>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 700, color: '#0F172A' }}>👤 Client: {item.client} ({item.budget})</span>
                <span>📍 {item.location}</span>
              </div>
            </div>

            {/* AI Note Banner */}
            <div style={{ padding: '8px 12px', borderRadius: '6px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', fontSize: '11.5px', fontWeight: 600, color: '#1E40AF', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} className="pulse-ai" style={{ color: '#2563EB' }} />
              <span>{item.aiNote}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
