import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { useState, useEffect } from 'react';

export default function LiveFeed() {
  const { data: feeds, isLoading, error } = useQuery({
    queryKey: ['liveFeed'],
    queryFn: async () => {
      const res = await api.get('/feed');
      return res.data;
    },
  });

  const items = feeds && feeds.length > 0 ? feeds : [];

  return (
    <div className="fixed right-0 top-20 bottom-0 w-64 bg-white border-l border-deep-100 shadow-sm z-40 overflow-hidden hidden lg:block">
      <div className="px-4 py-3 border-b border-deep-100">
        <h3 className="caption font-display text-deep-700 uppercase tracking-wider">Latest Updates</h3>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ocean-600"></div>
        </div>
      ) : error ? (
        <div className="text-center py-4 text-red-500 text-xs px-4">
          Failed to load live updates.
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-8 text-deep-500 text-xs px-4">
          No live updates yet. Check back soon!
        </div>
      ) : (
        <div className="relative h-full overflow-hidden">
          <div className="livefeed-ticker flex flex-col gap-3 px-4 py-4 animate-ticker">
            {items.concat(items).map((feed, index) => (
              <div
                key={index}
                className="text-sm text-deep-600 px-3 py-2 bg-deep-50 rounded-xl border border-deep-100"
              >
                {feed.title}
              </div>
            ))}
          </div>
        </div>
      )}
      <style>{`
        @keyframes ticker {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}