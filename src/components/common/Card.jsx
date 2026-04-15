const Card = ({ children, title, subtitle, className = '', onClick, hoverable = true }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl shadow-card p-6 transition-all duration-200 
        ${hoverable ? 'hover:shadow-lg hover:scale-[1.01] cursor-pointer' : ''} 
        ${className}`}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;