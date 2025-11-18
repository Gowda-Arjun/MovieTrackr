import "./Login.css";

export default function Login() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        
        <form className="auth-form">
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          
          <button>Login</button>
        </form>

        <p className="auth-switch">
          Don't have an account? <a href="/signup">Signup</a>
        </p>
      </div>
    </div>
  );
}
