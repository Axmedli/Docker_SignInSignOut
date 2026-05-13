import { useState } from 'react';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import Welcome from './pages/Welcome';
import './App.css';

export default function App() {
  const [page, setPage] = useState('signin');
  const [user, setUser] = useState(null);

  if (user) return <Welcome username={user} onLogout={() => setUser(null)} />;

  return (
    <div className="container">
      {page === 'signin' ? (
        <SignIn onLogin={setUser} onSwitch={() => setPage('signup')} />
      ) : (
        <SignUp onSwitch={() => setPage('signin')} />
      )}
    </div>
  );
}
