import React, { useState } from 'react';
import Button from './Button';
import Input from './Input';

interface AuthFormProps {
  mode: 'login' | 'signup';
  onSubmit: (data: any) => void;
  loading?: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (mode === 'signup') {
      if (!formData.firstName.trim()) {
        newErrors.firstName = 'First name is required';
      }
      if (!formData.lastName.trim()) {
        newErrors.lastName = 'Last name is required';
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (mode === 'signup' && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {mode === 'signup' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-up">
          <Input
            label="First Name"
            value={formData.firstName}
            onChange={(value) => updateField('firstName', value)}
            error={errors.firstName}
            required
            icon="bi-person"
            placeholder="John"
          />
          <Input
            label="Last Name"
            value={formData.lastName}
            onChange={(value) => updateField('lastName', value)}
            error={errors.lastName}
            required
            icon="bi-person"
            placeholder="Doe"
          />
        </div>
      )}

      <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <Input
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={(value) => updateField('email', value)}
          error={errors.email}
          required
          icon="bi-envelope"
          placeholder="john@example.com"
        />
      </div>

      <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <Input
          label="Password"
          type="password"
          value={formData.password}
          onChange={(value) => updateField('password', value)}
          error={errors.password}
          required
          icon="bi-lock"
          placeholder="Enter your password"
        />
      </div>

      {mode === 'signup' && (
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Input
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            onChange={(value) => updateField('confirmPassword', value)}
            error={errors.confirmPassword}
            required
            icon="bi-lock"
            placeholder="Confirm your password"
          />
        </div>
      )}

      <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
        >
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </Button>
      </div>
    </form>
  );
};

export default AuthForm;
