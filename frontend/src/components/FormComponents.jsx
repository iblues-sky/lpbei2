export const Input = ({ label, error, type = 'text', ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>}
      <input
        type={type}
        className={`w-full px-4 py-2.5 rounded-lg border-2 transition-all ${
          error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
        } focus:border-primary focus:ring-2 focus:ring-primary/20`}
        {...props}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};

export const Textarea = ({ label, error, ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>}
      <textarea
        className={`w-full px-4 py-2.5 rounded-lg border-2 transition-all resize-vertical ${
          error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
        } focus:border-primary focus:ring-2 focus:ring-primary/20`}
        {...props}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};

export const Select = ({ label, error, options, ...props }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>}
      <select
        className={`w-full px-4 py-2.5 rounded-lg border-2 transition-all ${
          error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
        } focus:border-primary focus:ring-2 focus:ring-primary/20`}
        {...props}
      >
        <option value="">Select an option</option>
        {options?.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
};
