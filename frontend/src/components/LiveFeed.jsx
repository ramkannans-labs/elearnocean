import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

export default function LiveFeed() {
  const { data: feeds, isLoading, error } = useQuery({
    queryKey: ['liveFeed'],
    queryFn: async () => {
      const res = await api.get('/api/feed');
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-500">
        Failed to load live updates.
      </div>
    );
  }

  return (
    <div className="bg-white py-4 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="text-sm font-medium text-slate-600">
            Latest Updates
          </div>
          <div className="flex items-center gap-4">
            {feeds && feeds.length > 0 ? (
              <div className="overflow-x-auto whitespace-nowrap">
                {feeds.map((feed, index) => (
                  <span key={index} className="inline-block whitespace-no-wrap text-sm text-slate-600 px-2 py-1 bg-slate-50 rounded">
                    {feed.title}
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-center text-slate-500">
                No live updates yet. Check back soon!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}