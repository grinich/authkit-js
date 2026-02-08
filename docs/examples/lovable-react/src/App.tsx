import { useAuthKit } from './hooks/useAuthKit';

function App() {
  const { user, isLoading, isSignedIn, signIn, signOut, getAccessToken } = useAuthKit();

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h1>Lovable + AuthKit.js</h1>
        <div className="nav-actions">
          {isSignedIn ? (
            <div className="user-menu">
              <span className="user-email">{user?.email}</span>
              <button onClick={() => signOut()} className="btn btn-secondary">
                Sign Out
              </button>
            </div>
          ) : (
            <button onClick={() => signIn()} className="btn btn-primary">
              Sign In
            </button>
          )}
        </div>
      </nav>

      <main className="main">
        {isSignedIn ? (
          <Dashboard user={user} getAccessToken={getAccessToken} />
        ) : (
          <Hero onSignIn={signIn} />
        )}
      </main>
    </div>
  );
}

function Hero({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="hero">
      <h2>Welcome to your authenticated app</h2>
      <p>Built with Lovable.dev and AuthKit.js</p>
      <div className="features">
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>Secure by Default</h3>
          <p>Authentication required automatically</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⚡</span>
          <h3>Zero Config</h3>
          <p>Just add the script tag</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🎨</span>
          <h3>React Hooks</h3>
          <p>Clean integration with useAuthKit</p>
        </div>
      </div>
      <button onClick={onSignIn} className="btn btn-primary btn-large">
        Get Started
      </button>
    </div>
  );
}

function Dashboard({ user, getAccessToken }: { user: any; getAccessToken: () => string | null }) {
  return (
    <div className="dashboard">
      <h2>Welcome back, {user?.firstName || user?.email}! 👋</h2>

      <div className="info-card">
        <h3>Your Profile</h3>
        <dl>
          <dt>Email:</dt>
          <dd>{user?.email}</dd>
          {user?.firstName && (
            <>
              <dt>Name:</dt>
              <dd>{user.firstName} {user.lastName}</dd>
            </>
          )}
          <dt>User ID:</dt>
          <dd className="mono">{user?.sub}</dd>
        </dl>
      </div>

      <div className="info-card">
        <h3>Access Token</h3>
        <button
          onClick={() => {
            const token = getAccessToken();
            console.log('Access Token:', token);
            alert('Token logged to console!');
          }}
          className="btn btn-secondary"
        >
          Log Token to Console
        </button>
      </div>

      <div className="info-card">
        <h3>API Integration</h3>
        <pre className="code-block">{`const response = await fetch('/api/data', {
  headers: {
    'Authorization': \`Bearer \${getAccessToken()}\`
  }
});`}</pre>
      </div>
    </div>
  );
}

export default App;
