import React, { useState } from 'react';

interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  icon?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  icon
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-secondary-700">
        {label}
        {required && <span className="text-error-500 ml-1">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <i className={`bi ${icon} text-secondary-400`}></i>
          </div>
        )}
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3 ${icon ? 'pl-12' : ''} ${type === 'password' ? 'pr-12' : ''} 
            border-2 rounded-xl transition-all duration-300 
            bg-white focus:outline-none font-medium
            ${error 
              ? 'border-error-500 focus:border-error-500 focus:ring-4 focus:ring-error-50' 
              : focused 
                ? 'border-primary-500 focus:ring-4 focus:ring-primary-50' 
                : 'border-secondary-200 hover:border-secondary-300'
            }
          `}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-secondary-400 hover:text-secondary-600 transition-colors"
          >
            <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
          </button>
        )}
      </div>
      {error && (
        <p className="text-sm text-error-500 flex items-center animate-slide-up">
          <i className="bi bi-exclamation-circle mr-2"></i>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
