import { AlertCircle, CheckCircle, InfoIcon, XCircle } from 'lucide-react';

export const Notification = ({ message, type = 'info', onClose }) => {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800'
  };

  const icons = {
    info: <InfoIcon size={20} />,
    success: <CheckCircle size={20} />,
    warning: <AlertCircle size={20} />,
    error: <XCircle size={20} />
  };

  return (
    <div className={`border-l-4 ${styles[type]} p-4 rounded-lg flex items-center justify-between gap-3 animate-slideIn`}>
      <div className="flex items-center gap-3">
        {icons[type]}
        <p>{message}</p>
      </div>
      <button onClick={onClose} className="hover:opacity-70">✕</button>
    </div>
  );
};

export default Notification;
