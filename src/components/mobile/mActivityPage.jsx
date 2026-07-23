import React, { useState } from 'react';
import { Calendar, Phone, MessageSquare, Mail, Users, MapPin, Plus } from 'lucide-react';

export function MActivityPage({ activities, onOpenQuickActions }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [calendarCategory, setCalendarCategory] = useState('today');

  const filteredActivities = activities.filter(act => {
    if (activeFilter === 'all') return true;
    return act.type === activeFilter;
  });

  const calendarTasks = activities.filter(act => act.category === calendarCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-main)' }}>Activity & Calendar</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Follow-ups & touchpoint stream.</p>
        </div>
        <button onClick={onOpenQuickActions} className="btn btn-primary" style={{ height: '36px', padding: '0 10px', fontSize: '12px' }}>
          <Plus size={14} /> New
        </button>
      </div>

      {/* Follow-up Calendar Category Pills */}
      <div style={{
        display: 'flex',
        backgroundColor: 'var(--surface-card)',
        padding: '4px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)'
      }}>
        <button
          onClick={() => setCalendarCategory('today')}
          className={`btn ${calendarCategory === 'today' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ flex: 1, height: '32px', fontSize: '11px', padding: 0 }}
        >
          Today's Tasks
        </button>
        <button
          onClick={() => setCalendarCategory('tomorrow')}
          className={`btn ${calendarCategory === 'tomorrow' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ flex: 1, height: '32px', fontSize: '11px', padding: 0 }}
        >
          Tomorrow
        </button>
        <button
          onClick={() => setCalendarCategory('week')}
          className={`btn ${calendarCategory === 'week' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ flex: 1, height: '32px', fontSize: '11px', padding: 0 }}
        >
          This Week
        </button>
      </div>

      {/* Mobile Calendar Task Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {calendarTasks.map((task) => (
          <div key={task.id} style={{
            padding: '12px',
            backgroundColor: 'var(--surface-card)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>{task.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{task.client} • {task.time}</div>
            </div>
            <span className={`badge ${task.status === 'Completed' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '10px' }}>
              {task.status}
            </span>
          </div>
        ))}
      </div>

      {/* Multi-Channel Activity Filters */}
      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
        <button onClick={() => setActiveFilter('all')} className={`btn ${activeFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`} style={{ height: '30px', fontSize: '11px', padding: '0 10px', flexShrink: 0 }}>All</button>
        <button onClick={() => setActiveFilter('call')} className={`btn ${activeFilter === 'call' ? 'btn-primary' : 'btn-secondary'}`} style={{ height: '30px', fontSize: '11px', padding: '0 10px', flexShrink: 0 }}><Phone size={12} /> Calls</button>
        <button onClick={() => setActiveFilter('email')} className={`btn ${activeFilter === 'email' ? 'btn-primary' : 'btn-secondary'}`} style={{ height: '30px', fontSize: '11px', padding: '0 10px', flexShrink: 0 }}><Mail size={12} /> Emails</button>
        <button onClick={() => setActiveFilter('whatsapp')} className={`btn ${activeFilter === 'whatsapp' ? 'btn-primary' : 'btn-secondary'}`} style={{ height: '30px', fontSize: '11px', padding: '0 10px', flexShrink: 0 }}><MessageSquare size={12} /> WhatsApp</button>
        <button onClick={() => setActiveFilter('meeting')} className={`btn ${activeFilter === 'meeting' ? 'btn-primary' : 'btn-secondary'}`} style={{ height: '30px', fontSize: '11px', padding: '0 10px', flexShrink: 0 }}><Users size={12} /> Meetings</button>
      </div>

      {/* Activity Timeline Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filteredActivities.map((act) => (
          <div key={act.id} style={{
            padding: '12px',
            backgroundColor: 'var(--surface-card)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor: act.type === 'whatsapp' ? 'rgba(34, 197, 94, 0.12)' : 'var(--accent-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: act.type === 'whatsapp' ? '#16A34A' : 'var(--accent)',
              flexShrink: 0
            }}>
              {act.type === 'meeting' && <Users size={18} />}
              {act.type === 'call' && <Phone size={18} />}
              {act.type === 'whatsapp' && <MessageSquare size={18} />}
              {act.type === 'email' && <Mail size={18} />}
            </div>

            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)' }}>{act.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{act.client} • {act.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
