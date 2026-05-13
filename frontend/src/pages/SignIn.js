import { useState } from 'react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function SignIn({ onLogin, onSwitch }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    setError('');
    if (!form.email || !form.password)
      return setError('Bütün sahələri doldurun.');

    const params = new URLSearchParams({ email: form.email, password: form.password });
    const res = await fetch(`${API}/auth/signin?${params}`, { method: 'POST' });

    if (res.ok) {
      const data = await res.json();
      onLogin(data.email);
    } else {
      const text = await res.text();
      setError(text);
    }
  };

  return (
    <div className="card">
      <h2>Daxil ol</h2>
      {error && <p className="error">{error}</p>}
      <div className="field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} /></div>
      <div className="field"><label>Şifrə</label><input type="password" value={form.password} onChange={set('password')} /></div>
      <button onClick={submit}>Daxil ol</button>
      <p className="link">Hesabın yoxdur? <span onClick={onSwitch}>Qeydiyyat</span></p>
    </div>
  );
}
