export default function Welcome({ username, onLogout }) {
  return (
    <div className="welcome">
      <h1>Welcome, {username}! 👋</h1>
      <button onClick={onLogout}>Çıxış</button>
    </div>
  );
}
