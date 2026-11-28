import React from 'react';

export default function BackToHub() {
  return (
    <footer
      style={{
        borderTop: '1px solid #e5e7eb',
        background: '#fff',
        padding: '16px',
        textAlign: 'center',
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        fontSize: 14,
      }}
    >
      <a href="https://mastercard-gateway-demo-hub.vercel.app" style={{ color: '#4338ca', textDecoration: 'none' }}>
        ← Back to Demo Hub
      </a>
    </footer>
  );
}
