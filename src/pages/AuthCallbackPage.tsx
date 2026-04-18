import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { handleGoogleCallback } from '../api/authApi';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { loginSuccess, setError } from '../store/authSlice';
import { showNotification } from '../store/uiSlice';

export default function AuthCallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');

    if (!code) {
      setStatus('error');
      dispatch(setError('No authorization code received from Google.'));
      setTimeout(() => navigate('/'), 2000);
      return;
    }

    handleGoogleCallback(code, state || '')
      .then(data => {
        dispatch(loginSuccess({ user: data.user, token: data.token }));
        dispatch(showNotification({ type: 'success', message: `Welcome, ${data.user.name}!` }));
        setStatus('success');
        setTimeout(() => navigate('/dashboard'), 1000);
      })
      .catch(err => {
        console.error('Auth callback error:', err);
        dispatch(setError('Authentication failed. Please try again.'));
        setStatus('error');
        setTimeout(() => navigate('/'), 2000);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b14] flex items-center justify-center">
      <div className="text-center">
        {status === 'loading' && (
          <>
            <Loader2 size={40} className="text-indigo-400 animate-spin mx-auto mb-4" />
            <p className="text-white font-semibold">Signing you in...</p>
            <p className="text-white/40 text-sm mt-1">Please wait while we verify your account</p>
          </>
        )}
        {status === 'success' && (
          <>
            <div className="text-5xl mb-4">✅</div>
            <p className="text-white font-semibold">Login successful!</p>
            <p className="text-white/40 text-sm mt-1">Redirecting to dashboard...</p>
          </>
        )}
        {status === 'error' && (
          <>
            <div className="text-5xl mb-4">❌</div>
            <p className="text-white font-semibold">Authentication failed</p>
            <p className="text-white/40 text-sm mt-1">Redirecting back to home...</p>
          </>
        )}
      </div>
    </div>
  );
}
