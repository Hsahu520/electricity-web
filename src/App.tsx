// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
//
// function App() {
//   const [count, setCount] = useState(0)
//
//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }
//
// export default App


import { useEffect, useState } from 'react';
import { listProfiles, createProfile, type Profile, health } from './lib/api';

export default function App() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Checking API...');

  useEffect(() => {
    (async () => {
      try {
        const h = await health();
        setStatus(`API: ${h.status}`);
        setProfiles(await listProfiles());
      } catch (e) {
        setStatus('API unreachable');
      }
    })();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const p = await createProfile(name.trim());
    setProfiles((prev) => [p, ...prev]);
    setName('');
  }

  return (
    <div style={{ maxWidth: 680, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Electricity Billing — Profiles</h1>
      <p>{status}</p>

      <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New profile name"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
      </form>

      <ul style={{ marginTop: 24 }}>
        {profiles.map(p => (
          <li key={p.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            <strong>{p.name}</strong>
            <div style={{ color: '#666', fontSize: 12 }}>{new Date(p.createdAt).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
