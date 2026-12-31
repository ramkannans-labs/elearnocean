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
    <div className="w-full bg-white border-b border-deep-100 shadow-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
        <h3 className="caption font-display text-deep-700 uppercase tracking-wider shrink-0">Latest Updates</h3>
        {isLoading ? (
          <div className="flex justify-center items-center py-2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-ocean-600"></div>
          </div>
        ) : error ? (
          <div className="text-red-500 text-xs">Failed to load live updates.</div>
        ) : items.length === 0 ? (
          <div className="text-deep-500 text-xs">No live updates yet. Check back soon!</div>
        ) : (
          <div className="relative flex-1 overflow-hidden">
            <div className="livefeed-ticker flex gap-3 animate-ticker-h">
              {items.concat(items).map((feed, index) => (
                <div
                  key={index}
                  className="shrink-0 text-sm text-deep-600 px-3 py-1.5 bg-deep-50 rounded-xl border border-deep-100 whitespace-nowrap"
                >
                  {feed.title}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes ticker-h {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker-h {
          animation: ticker-h 40s linear infinite;
        }
        .animate-ticker-h:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
