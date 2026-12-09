import React from 'react';

// Illustrations for the landing page's feature list, carried over from the FoundIt design.
// They are pictures of each feature, not live data.
export const FEATURE_ART: React.ReactNode[] = [
  // 0
  (
<div style={{ width: '100%', maxWidth: '400px', position: 'relative', borderRadius: '18px', overflow: 'hidden', background: '#EEF1EE', height: '340px' }}>
<svg viewBox="0 0 400 340" width="100%" height="340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of campus with three posts pinned" style={{ display: 'block' }}>
<rect width="400" height="340" fill="#EEF1EE"></rect>
<path d="M0 240 C100 220 180 270 260 240 S360 190 400 200" stroke="#FFFFFF" strokeWidth="20" fill="none"></path>
<path d="M130 0 C150 110 110 200 160 340" stroke="#FFFFFF" strokeWidth="16" fill="none"></path>
<path d="M300 0 L316 340" stroke="#FFFFFF" strokeWidth="12" fill="none"></path>
<rect x="30" y="40" width="80" height="64" rx="10" fill="#DDE3DE"></rect>
<rect x="180" y="30" width="96" height="74" rx="10" fill="#DDE3DE"></rect>
<rect x="190" y="130" width="80" height="64" rx="10" fill="#DDE3DE"></rect>
<rect x="330" y="60" width="56" height="90" rx="10" fill="#DDE3DE"></rect>
<rect x="30" y="270" width="90" height="50" rx="10" fill="#DDE3DE"></rect>
<circle cx="70" cy="72" r="9" fill="#A64B00" stroke="#FFFFFF" strokeWidth="3"></circle>
<circle cx="358" cy="104" r="9" fill="#0058B0" stroke="#FFFFFF" strokeWidth="3"></circle>
<defs><radialGradient id="beam0" gradientUnits="userSpaceOnUse" cx="230" cy="160" r="58"><stop offset="0" stopColor="#2F7BF6" stopOpacity="0.55"></stop><stop offset="1" stopColor="#2F7BF6" stopOpacity="0"></stop></radialGradient><filter id="ds0" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" floodColor="#000000" floodOpacity="0.28"></feDropShadow></filter></defs>
<circle cx="230" cy="160" r="32" fill="#2F7BF6" fillOpacity="0.12" stroke="#2F7BF6" strokeOpacity="0.35" strokeWidth="1"></circle>
<path d="M230 160 L200 111 A58 58 0 0 1 260 111 Z" fill="url(#beam0)" transform="rotate(35 230 160)"></path>
<circle cx="230" cy="160" r="11.5" fill="#FFFFFF" filter="url(#ds0)"></circle>
<circle cx="230" cy="160" r="8" fill="#2F7BF6"></circle>
</svg>
<div style={{ position: 'absolute', left: '50%', top: '204px', transform: 'translateX(-30%)', width: '220px', background: '#FFFFFF', borderRadius: '14px', padding: '12px 14px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', flexDirection: 'column', gap: '1px' }}>
<span style={{ fontSize: '13px', fontWeight: '600', color: '#0058B0' }}>Found · Oct 25</span>
<span style={{ fontSize: '15px', fontWeight: '600' }}>Keys with a blue lanyard</span>
<span style={{ fontSize: '13px', color: '#6E6E73' }}>Woodward Hall, room 106</span>
</div>
</div>
  ),
  // 1
  (
<div style={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 14 }}>
<div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px', height: 44, borderRadius: 12, background: '#F2F2F7', fontSize: 17 }}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
<span>blue keys</span><span style={{ width: 2, height: 20, marginLeft: -6, background: '#00703C' }}></span>
</div>
<div style={{ background: '#F5F5F7', borderRadius: 14, overflow: 'hidden' }}>
<div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 60, padding: '10px 16px', borderBottom: '1px solid #E5E5EA' }}><div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}><span style={{ fontSize: 13, fontWeight: 600, color: '#0058B0' }}>Found · Oct 25</span><span style={{ fontWeight: 600 }}>Keys with a blue lanyard</span></div><span style={{ fontSize: 13, color: '#6E6E73' }}>Best match</span></div>
<div style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 60, padding: '10px 16px', borderBottom: 'none' }}><div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}><span style={{ fontSize: 13, fontWeight: 600, color: '#A64B00' }}>Lost · Oct 24</span><span style={{ fontWeight: 600 }}>Car keys, blue keychain</span></div></div>
</div>
<span style={{ margin: '0 16px', fontSize: 13, color: '#6E6E73' }}>Searches titles, descriptions and places. Title matches come first.</span>
</div>
  ),
  // 2
  (
<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
<div style={{ background: '#F5F5F7', borderRadius: 18, padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
<span style={{ fontSize: 13, fontWeight: 600, color: '#0058B0' }}>Found · Keys with a blue lanyard</span>
<span style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.02em' }}>Is this yours?</span>
<span style={{ fontSize: 15, color: '#6E6E73' }}>The finder asks:</span>
<span style={{ padding: '12px 14px', borderRadius: 12, background: '#FFFFFF', fontWeight: 600 }}>What’s attached to the keyring?</span>
</div>
<span style={{ margin: '0 16px', fontSize: 13, color: '#6E6E73' }}>Only the real owner knows the answer. No phone numbers are ever posted.</span>
</div>
  ),
  // 3
  (
<div style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
<div style={{ borderRadius: '18px', overflow: 'hidden', height: '230px', background: '#EEF1EE' }}>
<svg viewBox="0 0 400 230" width="100%" height="230" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map with drop-off points A, B and C" style={{ display: 'block' }}>
<rect width="400" height="230" fill="#EEF1EE"></rect>
<path d="M0 170 C100 150 170 190 260 170 S360 130 400 140" stroke="#FFFFFF" strokeWidth="18" fill="none"></path>
<path d="M120 0 C140 80 100 150 150 230" stroke="#FFFFFF" strokeWidth="14" fill="none"></path>
<path d="M300 0 L314 230" stroke="#FFFFFF" strokeWidth="10" fill="none"></path>
<rect x="170" y="24" width="100" height="64" rx="10" fill="#DDE3DE"></rect>
<rect x="180" y="104" width="80" height="54" rx="10" fill="#DDE3DE"></rect>
<rect x="326" y="40" width="60" height="80" rx="10" fill="#DDE3DE"></rect>
<rect x="24" y="30" width="80" height="60" rx="10" fill="#DDE3DE"></rect>
<defs><radialGradient id="beam3" gradientUnits="userSpaceOnUse" cx="82" cy="176" r="58"><stop offset="0" stopColor="#2F7BF6" stopOpacity="0.55"></stop><stop offset="1" stopColor="#2F7BF6" stopOpacity="0"></stop></radialGradient><filter id="ds3" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" floodColor="#000000" floodOpacity="0.28"></feDropShadow></filter></defs>
<circle cx="82" cy="176" r="32" fill="#2F7BF6" fillOpacity="0.12" stroke="#2F7BF6" strokeOpacity="0.35" strokeWidth="1"></circle>
<path d="M82 176 L52 127 A58 58 0 0 1 112 127 Z" fill="url(#beam3)" transform="rotate(51 82 176)"></path>
<circle cx="82" cy="176" r="11.5" fill="#FFFFFF" filter="url(#ds3)"></circle>
<circle cx="82" cy="176" r="8" fill="#2F7BF6"></circle>
<g><circle cx="220" cy="56" r="15" fill="#1D1D1F"></circle><text x="220" y="61" textAnchor="middle" fontFamily="-apple-system, Inter, sans-serif" fontSize="14" fontWeight="600" fill="#FFFFFF">A</text></g>
<g><circle cx="220" cy="131" r="15" fill="#1D1D1F"></circle><text x="220" y="136" textAnchor="middle" fontFamily="-apple-system, Inter, sans-serif" fontSize="14" fontWeight="600" fill="#FFFFFF">B</text></g>
<text x="82" y="222" textAnchor="middle" fontFamily="-apple-system, Inter, sans-serif" fontSize="13" fontWeight="600" fill="#1D1D1F">You</text>
<g><circle cx="356" cy="80" r="15" fill="#1D1D1F"></circle><text x="356" y="85" textAnchor="middle" fontFamily="-apple-system, Inter, sans-serif" fontSize="14" fontWeight="600" fill="#FFFFFF">C</text></g>
</svg>
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', fontSize: '13px' }}>
<span><strong style={{ display: 'block', fontSize: '15px', fontWeight: '600' }}>A · Library</strong><span style={{ color: '#6E6E73' }}>Front Desk</span></span>
<span><strong style={{ display: 'block', fontSize: '15px', fontWeight: '600' }}>B · Union</strong><span style={{ color: '#6E6E73' }}>Information Desk</span></span>
<span><strong style={{ display: 'block', fontSize: '15px', fontWeight: '600' }}>C · Police</strong><span style={{ color: '#6E6E73' }}>Lost and Found</span></span>
</div>
</div>
  ),
  // 4
  (
<div style={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 10 }}>
<span style={{ fontSize: 15, fontWeight: 600, color: '#6E6E73', margin: '0 16px' }}>Comments · Black water bottle</span>
<div style={{ background: '#F5F5F7', borderRadius: 14, overflow: 'hidden' }}>
<div style={{ display: 'flex', gap: 12, padding: '14px 16px', borderBottom: '1px solid #E5E5EA' }}><span style={{ width: 36, height: 36, flex: 'none', borderRadius: 999, background: '#E8E8ED', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>J</span><div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontSize: 15 }}><strong style={{ fontWeight: 600 }}>Jordan</strong> <span style={{ color: '#6E6E73' }}>· 2h</span></span><span>I think I saw one like this near the front desk.</span></div></div>
<div style={{ display: 'flex', gap: 12, padding: '14px 16px' }}><span style={{ width: 36, height: 36, flex: 'none', borderRadius: 999, background: '#E8E8ED', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>R</span><div style={{ display: 'flex', flexDirection: 'column' }}><span style={{ fontSize: 15 }}><strong style={{ fontWeight: 600 }}>Raey</strong> <span style={{ color: '#6E6E73' }}>· 1h</span></span><span>Thank you! Heading there now.</span></div></div>
</div>
</div>
  ),
];
