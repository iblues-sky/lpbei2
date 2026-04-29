export const Skeleton = ({ width = 'w-full', height = 'h-4', className = '' }) => {
  return (
    <div className={`${width} ${height} bg-gray-200 rounded-lg animate-pulse ${className}`} />
  );
};

export const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
      <Skeleton height="h-48" />
      <Skeleton height="h-6" width="w-3/4" />
      <Skeleton height="h-4" />
      <Skeleton height="h-4" width="w-1/2" />
      <div className="flex gap-2">
        <Skeleton height="h-10" width="w-1/2" />
        <Skeleton height="h-10" width="w-1/2" />
      </div>
    </div>
  );
};

export default Skeleton;
