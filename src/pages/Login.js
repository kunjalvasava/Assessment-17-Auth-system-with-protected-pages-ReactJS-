import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { loginAPI } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // <--- IMPORT THE CSS HERE

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email === "admin@test.com" && password === "123456") {
      login("fake-jwt-token");
      navigate('/dashboard');
    } else {
      try {
        const response = await loginAPI({ email, password });
        login(response.data.token);
        navigate('/dashboard');
      } catch (err) {
        setError('Invalid credentials. Try admin@test.com / 123456');
      }
    }
  };

  return (
    <div className="login-container"> {/* Container for centering */}
      <div className="login-card">      {/* The white box */}
        <h2>Login</h2>
        {error && <p className="error-message">{error}</p>}
        
        <form className="login-form" onSubmit={handleSubmit}>
          <input 
            type="email" 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Email" 
            required 
          />
          <input 
            type="password" 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Password" 
            required 
          />
          <button type="submit" className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;