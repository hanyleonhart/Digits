'use client';

import React from 'react';

interface ChatBoxProps {
  color: string;
}

export default function ChatBox({ color }: ChatBoxProps) {
  return (
    <div style={styles.chatBox}>
      <div style={styles.chatHeader}>
        <strong>Direct Chat</strong>
        <span style={styles.chatCount}>3</span>
      </div>

      <div style={styles.chatMsg}>
        <b>Alexander Pierce</b> <small>23 Jan 2:00 pm</small>
        <p>Is this template really for free? That's unbelievable!</p>
      </div>

      <div style={styles.chatMsg}>
        <b>Sarah Bullock</b> <small>23 Jan 2:05 pm</small>
        <div style={{ ...styles.chatBubble, backgroundColor: color }}>
          You better believe it!
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  chatBox: {
    background: '#fff',
    border: '1px solid #ddd',
    borderRadius: '4px',
    padding: '15px',
  },
  chatHeader: {
    borderBottom: '1px solid #eee',
    paddingBottom: '8px',
    marginBottom: '8px',
    display: 'flex',
    justifyContent: 'space-between',
  },
  chatCount: {
    background: '#999',
    color: '#fff',
    borderRadius: '50%',
    padding: '2px 8px',
    fontSize: '12px',
  },
  chatMsg: {
    fontSize: '14px',
    marginBottom: '10px',
  },
  chatBubble: {
    padding: '8px 12px',
    color: '#fff',
    borderRadius: '12px',
    display: 'inline-block',
    marginTop: '5px',
    fontSize: '13px',
  },
};