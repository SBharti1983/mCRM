import React, { useState } from 'react';
import { MessageSquare, Mail, PhoneCall, Send, Search, Sparkles, CheckCheck, Paperclip, Phone, Video, Filter } from 'lucide-react';

export function OmnichannelInbox({ onSelectLead }) {
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [selectedThreadId, setSelectedThreadId] = useState('t-1');
  const [messageText, setMessageText] = useState('');

  const threads = [
    {
      id: 't-1',
      client: 'Rohan Verma',
      channel: 'WhatsApp',
      channelBg: '#DCFCE7',
      channelColor: '#16A34A',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80',
      lastMessage: 'Can we schedule the site visit for Thursday at 11 AM?',
      time: '10 mins ago',
      unread: true,
      property: 'Beverly Hills Sky Penthouse 12A ($4.5M / ₹38 Cr)'
    },
    {
      id: 't-2',
      client: 'Aarav Mehta',
      channel: 'Email',
      channelBg: '#EFF6FF',
      channelColor: '#2563EB',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      lastMessage: 'Re: 3D Floor plans for Malibu Ocean Estate. Received thank you!',
      time: '1 hour ago',
      unread: false,
      property: 'Malibu Waterfront Villa ($6.0M / ₹50 Cr)'
    },
    {
      id: 't-3',
      client: 'Priya Sharma',
      channel: 'Web Chat',
      channelBg: '#F3E8FF',
      channelColor: '#8B5CF6',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
      lastMessage: 'Is the counter-offer NCC document ready for review?',
      time: '2 hours ago',
      unread: true,
      property: 'Bel Air Sovereign Estate ($8.5M / ₹65 Cr)'
    }
  ];

  const activeThread = threads.find(t => t.id === selectedThreadId) || threads[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%', height: 'calc(100vh - 120px)' }}>
      {/* Page Header */}
      <div className="inbox-header-banner" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexShrink: 0, flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 3.5vw, 24px)', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
            Omnichannel Communication Inbox
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
            Unified WhatsApp, Email, SMS & Live Web Chat client conversations
          </p>
        </div>

        {/* Channel Filter Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {['all', 'WhatsApp', 'Email', 'Web Chat'].map(ch => (
            <button
              key={ch}
              onClick={() => setSelectedChannel(ch)}
              style={{
                padding: '6px 14px',
                fontSize: '11px',
                fontWeight: 700,
                borderRadius: '9999px',
                border: '1px solid var(--border)',
                backgroundColor: selectedChannel === ch ? '#2563EB' : 'var(--surface-card)',
                color: selectedChannel === ch ? '#FFFFFF' : 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              {ch.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Split Inbox Layout */}
      <div className="inbox-chat-grid" style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 'var(--space-4)', flex: 1, minHeight: 0 }}>
        {/* Left Thread Roster */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', paddingRight: '4px' }}>
          {threads.map(thread => (
            <div
              key={thread.id}
              onClick={() => setSelectedThreadId(thread.id)}
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: thread.id === selectedThreadId ? '#EFF6FF' : 'var(--surface-card)',
                border: thread.id === selectedThreadId ? '1px solid #BFDBFE' : '1px solid var(--border)',
                boxShadow: 'var(--shadow)',
                cursor: 'pointer'
              }}
              className="card-hover"
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '10px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', backgroundColor: thread.channelBg, color: thread.channelColor }}>
                  {thread.channel}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--text-subtle)' }}>{thread.time}</span>
              </div>
              <h4 style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 4px 0' }}>
                {thread.client}
              </h4>
              <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {thread.lastMessage}
              </p>
            </div>
          ))}
        </div>

        {/* Right Active Message View */}
        <div style={{ padding: '20px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface-card)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          {/* Thread Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '14px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src={activeThread.avatar} alt={activeThread.client} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>{activeThread.client}</h3>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>📍 Property: {activeThread.property}</div>
              </div>
            </div>
            <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '9999px', backgroundColor: activeThread.channelBg, color: activeThread.channelColor }}>
              ● Connected via {activeThread.channel}
            </span>
          </div>

          {/* Messages Body */}
          <div style={{ flex: 1, padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
            <div style={{ alignSelf: 'flex-start', maxWidth: '75%', padding: '10px 14px', borderRadius: '12px', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', fontSize: '13px', color: 'var(--text-main)' }}>
              {activeThread.lastMessage}
            </div>

            <div style={{ alignSelf: 'flex-end', maxWidth: '75%', padding: '10px 14px', borderRadius: '12px', backgroundColor: '#2563EB', color: '#FFFFFF', fontSize: '13px' }}>
              Hello {activeThread.client}, I have reserved Thursday 11 AM for your private walkthrough. Sending calendar invite now!
            </div>
          </div>

          {/* Reply Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '14px', borderTop: '1px solid var(--border)' }}>
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder={`Reply to ${activeThread.client} via ${activeThread.channel}...`}
              style={{ flex: 1, height: '40px', padding: '0 14px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--surface)', color: 'var(--text-main)', outline: 'none' }}
            />
            <button className="btn btn-primary" style={{ height: '40px', padding: '0 16px', borderRadius: '8px', background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', color: '#FFFFFF', border: 'none', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <Send size={15} />
              <span>Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
