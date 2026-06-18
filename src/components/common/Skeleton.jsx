const Skeleton = ({ type = 'text', count = 1, className = '' }) => {
  const skeletons = {
    text: (
      <div className={`h-4 bg-gray-200 rounded animate-pulse ${className}`} />
    ),
    circle: (
      <div className={`rounded-full bg-gray-200 animate-pulse ${className}`} />
    ),
    rect: (
      <div className={`bg-gray-200 rounded-lg animate-pulse ${className}`} />
    ),
    card: (
      <div className="bg-white rounded-xl shadow-card p-6">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse" />
          <div className="flex-1 space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
            <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full animate-pulse" />
          <div className="h-3 bg-gray-200 rounded w-5/6 animate-pulse" />
        </div>
      </div>
    ),
    table: (
      <div className="space-y-2">
        <div className="flex gap-4">
          <div className="h-8 bg-gray-200 rounded flex-1 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded flex-1 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded flex-1 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded flex-1 animate-pulse" />
        </div>
        {[...Array(count)].map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="h-12 bg-gray-100 rounded flex-1 animate-pulse" />
            <div className="h-12 bg-gray-100 rounded flex-1 animate-pulse" />
            <div className="h-12 bg-gray-100 rounded flex-1 animate-pulse" />
            <div className="h-12 bg-gray-100 rounded flex-1 animate-pulse" />
          </div>
        ))}
      </div>
    ),
  };

  if (type === 'table') return skeletons.table;

  return (
    <div className="space-y-3">
      {[...Array(count)].map((_, i) => (
        <div key={i}>{skeletons[type] || skeletons.text}</div>
      ))}
    </div>
  );
};

export default Skeleton;