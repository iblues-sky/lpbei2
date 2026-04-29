export const Card = ({ children, className = '', hoverable = false, ...props }) => {
  const hoverClass = hoverable ? 'hover:shadow-lg hover:scale-105 transition-all duration-300' : '';
  
  return (
    <div 
      className={`bg-white rounded-2xl shadow-md p-6 ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
