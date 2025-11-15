import React from 'react' 
interface ButtonProps { 
  children: React.ReactNode 
  variant?: 'primary' | 'secondary' | 'outline' 
  size?: 'sm' | 'md' | 'lg' 
  fullWidth?: boolean 
  onClick?: () => void 
  type?: 'button' | 'submit' | 'reset' 
  disabled?: boolean 
  className?: string 
} 
export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  onClick, 
  type = 'button', 
  disabled = false, 
  className = '', 
}: ButtonProps) { 
  const baseClasses = 
    'inline-flex items-center justify-center font-medium rounded-md transition-colors' 
  const variantClasses = { 
    primary: 
      'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 
focus:ring-offset-2', 
    secondary: 
      'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 
focus:ring-offset-2', 
    outline: 
      'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 focus:ring-2 
focus:ring-blue-500 focus:ring-offset-2', 
  } 
  const sizeClasses = { 
    sm: 'text-sm px-3 py-1.5', 
    md: 'text-base px-4 py-2', 
    lg: 'text-lg px-6 py-3', 
  } 
  const widthClass = fullWidth ? 'w-full' : '' 
  const disabledClass = disabled 
    ? 'opacity-50 cursor-not-allowed' 
    : 'cursor-pointer' 
  return ( 
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled} 
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} 
${widthClass} ${disabledClass} ${className}`} 
    > 
      {children} 
    </button> 
  ) 
}