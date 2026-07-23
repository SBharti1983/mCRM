import React, { useState } from 'react';
import { Calendar as CalendarIcon, Phone, MessageSquare, Mail, Users, CheckCircle2, Clock, Plus, MapPin, Filter } from 'lucide-react';

export function ActivityPage({ activities, onOpenQuickActions }) {
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'call' | 'email' | 'whatsapp' | 'meeting'
  const [calendarCategory, setCalendarCategory] = useState('today'); // 'today' | 'tomorrow' | 'week'

  // Filter activities based on interaction type
  const filteredActivities = activities.filter(act => {
    if (activeFilter === 'all') return true;
    return act.type === activeFilter;
  });

  // Filter tasks based on calendar bucket
  const calendarTasks = activities.filter(act => act.category === calendarCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      {/* Screen Header with One Primary Action */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 className="page-title">Activity Timeline & Calendar</h1>
          <p className="secondary-text" style={{ marginTop: '4px', fontSize: 'var(--text-base)' }}>
            Track multi-channel client touchpoints (Calls, Emails, WhatsApp, Meetings) and follow-up schedules.
          </p>
        </div>

        {/* ONE PRIMARY ACTION BUTTON */}
        <button onClick={onOpenQuickActions} className="btn btn-primary" style={{ height: 'var(--button-height)', padding: '0 var(--space-6)', fontSize: 'var(--text-base)' }}>
          <Plus size={20} />
          Schedule Follow-up
        </button>
      </div>

      {/* 12-Column Grid Layout: 5-Col Follow-up Calendar | 7-Col Multi-Channel Activity Timeline */}
      <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
        
        {/* Left Column: Follow-up Calendar (Today / Tomorrow / This Week) */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <CalendarIcon size={20} style={{ color: 'var(--accent)' }} />
              Follow-up Calendar
            </h2>
            <span className="badge badge-accent">{calendarTasks.length} Scheduled</span>
          </div>

          {/* Time Bucket Tabs: Today / Tomorrow / This Week */}
          <div style={{
            display: 'flex',
            backgroundColor: 'var(--surface)',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            marginBottom: 'var(--space-5)'
          }}>
            <button
              onClick={() => setCalendarCategory('today')}
              className={`btn ${calendarCategory === 'today' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ flex: 1, height: '34px', fontSize: '12px', padding: 0 }}
            >
              Today's Tasks
            </button>
            <button
              onClick={() => setCalendarCategory('tomorrow')}
              className={`btn ${calendarCategory === 'tomorrow' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ flex: 1, height: '34px', fontSize: '12px', padding: 0 }}
            >
              Tomorrow
            </button>
            <button
              onClick={() => setCalendarCategory('week')}
              className={`btn ${calendarCategory === 'week' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ flex: 1, height: '34px', fontSize: '12px', padding: 0 }}
            >
              This Week
            </button>
          </div>

          {/* Task List Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {calendarTasks.map((task) => (
              <div key={task.id} className="card-hover" style={{
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderLeft: '3.5px solid var(--accent)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                  <input
                    type="checkbox"
                    style={{ marginTop: '3px', cursor: 'pointer', accentColor: 'var(--accent)', width: '16px', height: '16px' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-main)' }}>{task.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      Client: <strong>{task.client}</strong>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 600, marginTop: '4px' }}>
                      🕒 {task.time} • {task.location}
                    </div>
                  </div>
                </div>
                <span className={`badge ${task.status === 'Completed' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '11px' }}>
                  {task.status}
                </span>
              </div>
            ))}

            {calendarTasks.length === 0 && (
              <div style={{ padding: 'var(--space-6)', textAlign: 'center', color: 'var(--text-subtle)', fontSize: '13px' }}>
                No tasks scheduled for this period.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Multi-Channel Activity Timeline (Calls / Emails / WhatsApp / Meetings) */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
            <div>
              <h2 className="card-title">Activity Timeline Feed</h2>
              <div style={{ fontSize: '11px', color: 'var(--text-subtle)', fontWeight: 600, marginTop: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>🤖 AI Auto-Logged Feed</span>
                <span>•</span>
                <span style={{ color: 'var(--accent)' }}>🕒 AI Last Updated 12s ago</span>
              </div>
            </div>
            <span className="badge badge-accent">REALTIME STREAM</span>
          </div>

          {/* Multi-Channel Activity Filter Tabs */}
          <div style={{
            display: 'flex',
            gap: 'var(--space-2)',
            overflowX: 'auto',
            marginBottom: 'var(--space-5)',
            paddingBottom: '4px'
          }}>
            <button
              onClick={() => setActiveFilter('all')}
              className={`btn ${activeFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
            >
              All Activity
            </button>
            <button
              onClick={() => setActiveFilter('call')}
              className={`btn ${activeFilter === 'call' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
            >
              <Phone size={13} /> Recent Calls
            </button>
            <button
              onClick={() => setActiveFilter('email')}
              className={`btn ${activeFilter === 'email' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
            >
              <Mail size={13} /> Emails
            </button>
            <button
              onClick={() => setActiveFilter('whatsapp')}
              className={`btn ${activeFilter === 'whatsapp' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
            >
              <MessageSquare size={13} /> WhatsApp
            </button>
            <button
              onClick={() => setActiveFilter('meeting')}
              className={`btn ${activeFilter === 'meeting' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
            >
              <Users size={13} /> Meetings
            </button>
          </div>

          {/* Activity Stream Feed Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {filteredActivities.map((act) => (
              <div key={act.id} className="card-hover" style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'var(--space-4)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border-light)',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: act.type === 'whatsapp' ? 'rgba(34, 197, 94, 0.12)' : act.type === 'email' ? 'rgba(59, 130, 246, 0.12)' : 'var(--accent-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: act.type === 'whatsapp' ? '#16A34A' : 'var(--accent)',
                  flexShrink: 0
                }}>
                  {act.type === 'meeting' && <Users size={20} />}
                  {act.type === 'call' && <Phone size={20} />}
                  {act.type === 'whatsapp' && <MessageSquare size={20} />}
                  {act.type === 'email' && <Mail size={20} />}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-main)' }}>{act.title}</div>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)' }}>{act.time}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Target Client: <strong>{act.client}</strong> • {act.location}
                  </div>
                </div>

                <button onClick={onOpenQuickActions} className="btn btn-ghost" style={{ height: '32px', padding: '0 8px', fontSize: '11px' }}>
                  1-Tap
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
