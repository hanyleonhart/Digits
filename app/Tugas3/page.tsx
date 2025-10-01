'use client';

import React from 'react';
import Widget from '../components/Widget';
import InfoBox from '../components/Infobox';
import ChatBox from '../components/Chatbox';

export default function Page() {
  return (
    <main style={styles.body}>
      <style>{globalCSS}</style>

      <h1 style={styles.title}>
        Widgets <span style={styles.subtitle}>Preview page</span>
      </h1>


      <div style={styles.grid}>
        <Widget title="MESSAGES" value="1,410" color="#00c0ef" />
        <Widget title="BOOKMARKS" value="410" color="#00a65a" />
        <Widget title="UPLOADS" value="13,648" color="#f39c12" />
        <Widget title="LIKES" value="93,139" color="#dd4b39" />
        <Widget title="BOOKMARKS" value="41,410" sub="70% Increase in 30 Days" color="#0073b7" />
        <Widget title="LIKES" value="41,410" sub="70% Increase in 30 Days" color="#00a65a" />
        <Widget title="EVENTS" value="41,410" sub="70% Increase in 30 Days" color="#f39c12" />
        <Widget title="COMMENTS" value="41,410" sub="70% Increase in 30 Days" color="#dd4b39" />
        <Widget title="New Orders" value="150" color="#00c0ef" />
        <Widget title="Bounce Rate" value="53%" color="#00a65a" />
        <Widget title="User Registrations" value="44" color="#f39c12" />
        <Widget title="Unique Visitors" value="65" color="#dd4b39" />
      </div>

      {/* Info Boxes */}
      <div style={styles.grid}>
        <InfoBox type="default" title="Expandable" />
        <InfoBox type="removable" title="Removable" />
        <InfoBox type="collapsable" title="Collapsable" />
        <InfoBox type="loading" title="Loading state" />
      </div>

      {/* Chat Boxes */}
      <div style={styles.grid}>
        <ChatBox color="#00c0ef" />
        <ChatBox color="#00a65a" />
        <ChatBox color="#f39c12" />
      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  body: {
    padding: '20px',
    fontFamily: 'sans-serif',
    background: '#f4f6f9',
  },
  title: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  subtitle: {
    color: '#888',
    fontSize: '14px',
    marginLeft: '10px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '15px',
    marginBottom: '30px',
  },
};

const globalCSS = `
  * {
    box-sizing: border-box;
  }
`;