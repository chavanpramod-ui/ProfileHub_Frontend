import React, { useEffect, useState } from 'react';
import axios from 'axios'; // <-- Imported axios
import AchievementPost from '../components/AchievementPost';
import PostActions from '../components/PostActions';
import PriorityQueue from '../components/PriorityQueue';
import { Loader2, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo';

const Home = () => {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(''); 
  const navigate = useNavigate();

  const [isLongLoad, setIsLongLoad] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLongLoad(true), 3000);
    const fetchFeed = async () => {
      try {
        const res = await axios.get('/api/users/achievements/feed');
        setFeed(res.data);
      } catch (err) {
        console.error("Feed error:", err);
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    };
    fetchFeed();
    return () => clearTimeout(timer);
  }, []);

  const profileImageUrl = (author) => {
    if (!author) return null;
    const src = author?.profilePicture || author?.avatar;
    if (!src || src.trim() === '') return null;
    
    // <-- CRITICAL FIX: Uses the global base URL from main.jsx instead of env variable
    const baseUrl = axios.defaults.baseURL || 'http://localhost:5000';
    return src.startsWith('http') ? src : `${baseUrl}/${src}`;
  };

  const filteredFeed = feed.filter((post) => {
    const searchLower = searchQuery.toLowerCase();
    const usernameMatch = post.author?.username?.toLowerCase().includes(searchLower);
    const nameMatch = post.author?.displayName?.toLowerCase().includes(searchLower);
    return usernameMatch || nameMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-sky-50 to-slate-50 text-charcoal pb-10">
      <header className="sticky top-0 z-40 bg-cool-gray/95 border-b border-sky-200 px-3 md:px-4 py-3 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.12)] backdrop-blur-xl">
        <div className="flex items-center gap-2 md:gap-8">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-cool-gray p-1 md:p-1.5 rounded-lg shadow-sm">
              <BrandLogo label={false} />
            </div>
            <h1 className="text-base md:text-xl font-bold tracking-tight text-charcoal whitespace-nowrap">
              Global Feed
            </h1>
          </div>

          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 md:h-5 w-4 md:w-5 text-slate-muted" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2 md:py-2.5 text-sm md:text-base border border-softgray rounded-xl leading-5 bg-cool-gray placeholder-gray-500 focus:outline-none focus:bg-cool-gray focus:border-sky-400 focus:ring-1 focus:ring-sky-200 transition-all duration-200"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-3 md:px-4 mt-4 md:mt-6">
        <div className="mb-4 md:mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal">Discover Professional Milestones</h2>
          <p className="text-slate-muted text-xs md:text-sm mt-1 font-medium">Trending updates from the developer community.</p>
        </div>

        {/* Mission Control: Priority Queue */}
        <PriorityQueue />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-sky-700">
            <Loader2 className="animate-spin mb-4 text-sky-600" size={40} />
            <span className="font-bold">Syncing Hub Updates...</span>
            {isLongLoad && (
              <span className="text-xs text-slate-muted mt-3 max-w-xs text-center">
                Waking up the backend server. This usually takes about 50 seconds on the free tier. Please hold on!
              </span>
            )}
          </div>
        ) : filteredFeed.length > 0 ? (
          <div className="space-y-4">
            {filteredFeed.map((post) => (
              <div key={post._id} className="bg-cool-gray rounded-[1.75rem] border border-sky-200 shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="p-5">
                  <div 
                    className="flex items-center gap-3 mb-4 cursor-pointer group w-fit"
                    onClick={() => navigate(`/${post.author.username}`)}
                  >
                    {profileImageUrl(post.author) ? (
                      <img
                        src={profileImageUrl(post.author)}
                        alt={post.author.displayName || post.author.username}
                        className="w-10 h-10 rounded-full object-cover border border-sky-200"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.outerHTML = `<div class="w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center text-white font-bold uppercase">${post.author.username.charAt(0)}</div>`;
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center text-white font-bold uppercase">
                        {post.author.username.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-charcoal group-hover:text-sky-700 transition-colors">
                        {post.author.displayName || post.author.username}
                      </h4>
                      <p className="text-[10px] text-slate-muted font-semibold uppercase tracking-widest">
                        Visit Hub Profile
                      </p>
                    </div>
                  </div>

                  <AchievementPost post={post} isOwner={false} compact />
                </div>

                <PostActions post={post} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-muted font-medium bg-cool-gray rounded-xl border border-sky-200 shadow-sm">
            No milestones found matching "{searchQuery}".
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;