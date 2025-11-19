import React, { useState } from 'react';
import AuthForm from './AuthForm';
import Button from './Button';

const AuthContainer: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => window.setTimeout(resolve, 2000));
    console.log(`${mode} data:`, data);
    setLoading(false);
    
    // Show success message (in real app, redirect to dashboard)
    alert(`${mode === 'login' ? 'Login' : 'Account creation'} successful!`);
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-6 shadow-lg">
            <i className="bi bi-shield-check text-white text-2xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-secondary-600">
            {mode === 'login' 
              ? 'Sign in to your account to continue' 
              : 'Join thousands of users who trust our platform'
            }
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-secondary-100 p-8 animate-scale-in">
          <AuthForm 
            mode={mode} 
            onSubmit={handleSubmit} 
            loading={loading}
          />

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-secondary-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-secondary-500">or</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={() => console.log('Google login')}
            >
              <i className="bi bi-google mr-3"></i>
              Continue with Google
            </Button>
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={() => console.log('Apple login')}
            >
              <i className="bi bi-apple mr-3"></i>
              Continue with Apple
            </Button>
          </div>

          {/* Toggle Mode */}
          <div className="text-center mt-8 pt-6 border-t border-secondary-100">
            <p className="text-secondary-600 mb-4">
              {mode === 'login' 
                ? "Don't have an account?" 
                : "Already have an account?"
              }
            </p>
            <Button
              variant="secondary"
              onClick={toggleMode}
              disabled={loading}
            >
              {mode === 'login' ? 'Create Account' : 'Sign In'}
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-sm text-secondary-500 mb-4">
            By continuing, you agree to our{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
              Privacy Policy
            </a>
          </p>
          <div className="flex items-center justify-center text-xs text-secondary-400">
            <i className="bi bi-lightning-charge-fill mr-1"></i>
            Powered by Websparks AI
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthContainer;
