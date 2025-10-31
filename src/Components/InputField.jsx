// components/InputField.jsx
import React, { useState } from 'react';

const InputField = React.forwardRef(({
  label,
  type = 'text',
  error,
  success,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
  size = 'medium',
  startIcon,
  endIcon,
  showPasswordToggle = false,
  className = '',
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const baseStyles = `
    block rounded-lg border-2 transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-1
    disabled:opacity-50 disabled:cursor-not-allowed
    placeholder-gray-400
  `;

  const sizeStyles = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2.5 text-base',
    large: 'px-4 py-3 text-lg',
  };

  const stateStyles = error
    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
    : success
    ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200';

  const widthStyle = fullWidth ? 'w-full' : '';

  const inputClasses = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${stateStyles}
    ${widthStyle}
    ${(startIcon || endIcon || showPasswordToggle) ? 'pr-10' : ''}
    ${startIcon ? 'pl-10' : ''}
  `.replace(/\s+/g, ' ').trim();

  const getInputType = () => {
    if (type === 'password' && showPasswordToggle) {
      return showPassword ? 'text' : 'password';
    }
    return type;
  };

  return (
    <div className={`${fullWidth ? 'w-full' : 'inline-block'} ${className}`}>
      {label && (
        <label className={`block text-sm font-medium mb-2 ${error ? 'text-red-600' : success ? 'text-green-600' : 'text-gray-700'}`}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {startIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            {startIcon}
          </div>
        )}
        
        <input
          ref={ref}
          type={getInputType()}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />
        
        {(endIcon || showPasswordToggle) && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {showPasswordToggle && type === 'password' ? (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            ) : (
              endIcon
            )}
          </div>
        )}
      </div>
      
      {(helperText || error) && (
        <p className={`mt-1 text-sm ${error ? 'text-red-600' : success ? 'text-green-600' : 'text-gray-500'}`}>
          {helperText || error}
        </p>
      )}
    </div>
  );
});

InputField.displayName = 'InputField';

export default InputField;