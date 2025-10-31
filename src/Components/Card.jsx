// components/Card.jsx
import React from 'react';

const Card = ({
  children,
  variant = 'elevated',
  padding = 'medium',
  borderRadius = 'lg',
  hover = false,
  className = '',
  ...props
}) => {
  const baseStyles = `
    transition-all duration-200
    overflow-hidden
  `;

  const variantStyles = {
    elevated: 'bg-white shadow-lg border border-gray-100',
    outlined: 'bg-white border-2 border-gray-200',
    filled: 'bg-gray-50 border border-gray-200',
  };

  const paddingStyles = {
    none: '',
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8',
  };

  const borderRadiusStyles = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
  };

  const hoverStyles = hover
    ? 'hover:shadow-xl hover:-translate-y-0.5'
    : '';

  const classes = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${borderRadiusStyles[borderRadius]}
    ${hoverStyles}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

// Card Subcomponents
Card.Header = ({ children, className = '', ...props }) => (
  <div className={`border-b border-gray-200 pb-4 mb-4 ${className}`} {...props}>
    {children}
  </div>
);

Card.Body = ({ children, className = '', ...props }) => (
  <div className={className} {...props}>
    {children}
  </div>
);

Card.Footer = ({ children, className = '', ...props }) => (
  <div className={`border-t border-gray-200 pt-4 mt-4 ${className}`} {...props}>
    {children}
  </div>
);

// Pre-built Card Variants
Card.Product = ({
  image,
  title,
  description,
  price,
  originalPrice,
  rating,
  category,
  onAddToCart,
  onFavorite,
  className = '',
  ...props
}) => (
  <Card hover className={`max-w-sm ${className}`} {...props}>
    <div className="relative">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      {category && (
        <span className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
          {category}
        </span>
      )}
    </div>
    
    <Card.Body>
      <h3 className="font-semibold text-lg mb-2 line-clamp-1">{title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-blue-600">${price}</span>
          {originalPrice && (
            <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
          )}
        </div>
        
        {rating && (
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400">★</span>
            <span className="text-sm font-medium">{rating}</span>
          </div>
        )}
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={onAddToCart}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add to Cart
        </button>
        <button
          onClick={onFavorite}
          className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
        >
          ♡
        </button>
      </div>
    </Card.Body>
  </Card>
);

Card.Profile = ({
  image,
  name,
  title,
  description,
  socialLinks,
  onMessage,
  onFollow,
  className = '',
  ...props
}) => (
  <Card className={`text-center max-w-xs ${className}`} {...props}>
    <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-4 border-blue-100">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover"
      />
    </div>
    
    <Card.Body>
      <h3 className="font-bold text-lg mb-1">{name}</h3>
      <p className="text-blue-600 text-sm mb-3">{title}</p>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      
      {socialLinks && (
        <div className="flex justify-center space-x-3 mb-4">
          {socialLinks}
        </div>
      )}
      
      <div className="flex space-x-2">
        <button
          onClick={onMessage}
          className="flex-1 border-2 border-blue-600 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors font-medium"
        >
          Message
        </button>
        <button
          onClick={onFollow}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Follow
        </button>
      </div>
    </Card.Body>
  </Card>
);

export default Card;