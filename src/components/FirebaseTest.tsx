import React from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { firestore } from '../firebase';

export default function FirebaseTest() {
  const checkEnv = () => {
    const pid = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    console.log('PID:', pid);
    alert('PID: ' + (pid || 'UNDEFINED'));
  };

  const testWrite = async () => {
    try {
      const docRef = await addDoc(collection(firestore, 'ping'), { ok: true, time: new Date() });
      alert('PING OK - Doc ID: ' + docRef.id);
      console.log('✅ Write success:', docRef.id);
    } catch (error: any) {
      alert('PING FAIL: ' + error.message);
      console.error('❌ Write error:', error);
    }
  };

  return (
    <div style={{ padding: '20px', background: '#1a1a1a', color: '#fff', borderRadius: '8px' }}>
      <h3>🧪 Firebase Debug Test</h3>
      <button onClick={checkEnv} style={{ marginRight: '10px', padding: '8px 16px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Check ENV
      </button>
      <button onClick={testWrite} style={{ padding: '8px 16px', background: '#2196F3', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Test Firestore Write
      </button>
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#aaa' }}>Open DevTools Console (F12) to see logs</p>
    </div>
  );
}
