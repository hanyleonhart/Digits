'use client';

import React from 'react';

interface WidgetProps {
  title: string;
  value: string;
  color: string;
  sub?: string;
}

export default function Widget({ title, value, color, sub }: WidgetProps) {
  return (
    <div style={{ ...styles.card, backgroundColor: color }}>
      <div>{title}</div>
      <div style={styles.value}>{value}</div>
      {sub && <div style={styles.sub}>{sub}</div>}
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    color: '#fff',
    padding: '15px',
    borderRadius: '4px',
    minHeight: '80px',
  },
  value: {
    fontSize: '22px',
    fontWeight: 'bold',
  },
  sub: {
    fontSize: '12px',
    marginTop: '5px',
  },
};