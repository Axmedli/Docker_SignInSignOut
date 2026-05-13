import { useState } from 'react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export default function SignUp({ onSwitch }) {
  const [form, setForm] = useState({ email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    setError(''); setSuccess('');
    if (!form.email || !form.password)
      return setError('Bütün sahələri doldurun.');
    if (form.password !== form.confirm)
      return setError('Şifrələr uyğun gəlmir.');

    const params = new URLSearchParams({ email: form.email, password: form.password });
    const res = await fetch(`${API}/auth/register?${params}`, { method: 'POST' });
    const text = await res.text();

    if (res.ok) {
      setSuccess('Qeydiyyat uğurlu! Daxil olun.');
      setForm({ email: '', password: '', confirm: '' });
    } else {
      setError(text);
    }
  };

  return (
    <div className="card">
      <h2>Qeydiyyat</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <div className="field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} /></div>
      <div className="field"><label>Şifrə</label><input type="password" value={form.password} onChange={set('password')} /></div>
      <div className="field"><label>Şifrəni təsdiq et</label><input type="password" value={form.confirm} onChange={set('confirm')} /></div>
      <button onClick={submit}>Qeydiyyat</button>
      <p className="link">Artıq hesabın var? <span onClick={onSwitch}>Daxil ol</span></p>
    </div>
  );
}
