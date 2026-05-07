import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!displayName || !email || !password)
      return setError('Please fill all fields');
    if (password.length < 6)
      return setError('Password must be at least 6 characters');
    setError('');
    setLoading(true);
    try {
      await login(email, password, displayName);
      navigate('/');
    } catch (err) {
      setError('Email already in use');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-44">
      <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-md shadow-2xl border border-gray-800">
        <div className="text-center mb-8">
          <h1 className="text-4xl mb-8">💬</h1>
          <h2 className="text-2xl mb-2 text-white">Welcome back</h2>
          <p className="text-gray-400 text-sm mt-1">
            Login to continue chatting
          </p>
        </div>

        {error && (
          <p className="bg-red-500/10 text-red-400 text-sm px-4 py-3 rounded-xl mb-4">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <input
            type="Name"
            placeholder="Name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 font-bold py-3 rounded-xl transition-colors"
          >
            {loading ? 'Create account...' : 'Sign Up'}
          </button>
        </div>

        <p className="text-gray-400 text-center mt-6 text-sm">
            Already have an account?{' '}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
