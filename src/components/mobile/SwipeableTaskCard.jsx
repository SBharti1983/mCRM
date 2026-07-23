import React, { useState, useRef, useEffect } from 'react';
import { Check, CalendarClock, Phone, MessageCircle, MoreHorizontal } from 'lucide-react';

export function SwipeableTaskCard({ children, onComplete, onReschedule, onCall, onWhatsApp, onMore }) {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  const startX = useRef(0);
  const currentX = useRef(0);
  
  // Max distances to swipe
  const SWIPE_RIGHT_MAX = 80; // Only 1 action (Complete)
  const SWIPE_LEFT_MAX = -240; // 4 actions on the right (60px each)

  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    currentX.current = e.touches[0].clientX;
    setIsSwiping(true);
  };

  const handleTouchMove = (e) => {
    if (!isSwiping) return;
    
    const diff = e.touches[0].clientX - startX.current;
    
    // Prevent swiping if completed
    if (isCompleted) return;

    // Resistance beyond max limits
    let newOffset = diff;
    if (newOffset > SWIPE_RIGHT_MAX + 20) newOffset = SWIPE_RIGHT_MAX + 20;
    if (newOffset < SWIPE_LEFT_MAX - 20) newOffset = SWIPE_LEFT_MAX - 20;
    
    // Prevent vertical scrolling while swiping horizontally
    if (Math.abs(diff) > 10) {
      // e.preventDefault() is tricky here without passive: false, but we rely on simple CSS touch-action
    }
    
    setSwipeOffset(newOffset);
  };

  const handleTouchEnd = () => {
    setIsSwiping(false);
    
    // Snap logic
    if (swipeOffset > SWIPE_RIGHT_MAX * 0.6) {
      // Trigger complete
      setSwipeOffset(SWIPE_RIGHT_MAX);
      setTimeout(() => {
        setIsCompleted(true);
        if (onComplete) onComplete();
        setTimeout(() => setSwipeOffset(0), 1000); // Reset after some time if needed
      }, 300);
    } else if (swipeOffset < SWIPE_LEFT_MAX * 0.4) {
      // Snap open left
      setSwipeOffset(SWIPE_LEFT_MAX);
    } else {
      // Snap back
      setSwipeOffset(0);
    }
  };

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        overflow: 'hidden', 
        borderRadius: 'var(--radius-md)',
        marginBottom: '10px',
        touchAction: 'pan-y' // Allow vertical scroll, but we handle horizontal
      }}
    >
      {/* Background Actions Layer */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        justifyContent: 'space-between',
        backgroundColor: '#F1F5F9',
        borderRadius: 'var(--radius-md)',
        zIndex: 0
      }}>
        {/* Left Actions (Revealed on Swipe Right) */}
        <div style={{ 
          width: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'flex-start',
          backgroundColor: '#10B981',
          paddingLeft: '24px',
          color: 'white',
          opacity: swipeOffset > 0 ? 1 : 0
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <Check size={24} strokeWidth={3} />
            <span style={{ fontSize: '11px', fontWeight: 700 }}>Complete</span>
          </div>
        </div>

        {/* Right Actions (Revealed on Swipe Left) */}
        <div style={{ 
          width: '60%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'flex-end',
          backgroundColor: '#0F172A',
          color: 'white',
          opacity: swipeOffset < 0 ? 1 : 0
        }}>
          <ActionBtn icon={CalendarClock} label="Reschedule" color="#F59E0B" onClick={() => { onReschedule?.(); setSwipeOffset(0); }} />
          <ActionBtn icon={Phone} label="Call" color="#3B82F6" onClick={() => { onCall?.(); setSwipeOffset(0); }} />
          <ActionBtn icon={MessageCircle} label="WhatsApp" color="#10B981" onClick={() => { onWhatsApp?.(); setSwipeOffset(0); }} />
          <ActionBtn icon={MoreHorizontal} label="More" color="#64748B" onClick={() => { onMore?.(); setSwipeOffset(0); }} />
        </div>
      </div>

      {/* Foreground Foreground Card Layer */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          zIndex: 10,
          transform: `translateX(${swipeOffset}px)`,
          transition: isSwiping ? 'none' : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          opacity: isCompleted ? 0.5 : 1,
          width: '100%',
          backgroundColor: 'var(--surface-card)', // Ensure it covers background
        }}
      >
        {/* If completed, show a strike-through overlay or just dim it */}
        {children}
      </div>
    </div>
  );
}

function ActionBtn({ icon: Icon, label, color, onClick }) {
  return (
    <div 
      onClick={onClick}
      style={{
        width: '60px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px',
        cursor: 'pointer',
        borderLeft: '1px solid rgba(255,255,255,0.1)'
      }}
    >
      <Icon size={20} style={{ color: color }} />
      <span style={{ fontSize: '10px', fontWeight: 600 }}>{label}</span>
    </div>
  );
}
