import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, User, Loader2 } from 'lucide-react';
import { blogPosts as staticBlogPosts } from '../data/blog';
import SectionTitle from '../components/ui/SectionTitle';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

const formatDate = (date: string) => {
  if (!date) return 'Recently';
  const d = new Date(date);
  return isNaN(d.getTime()) ? date : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const fallbackImages = ['/images/founders/harsha.jpg', '/images/founders/purvish.jpg'];
const fallbackAvatar = '/images/founders/harsha.jpg';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time instant stream listener with local browser caching
    const unsubscribe = onSnapshot(
      collection(db, 'blogs'),
      (snap) => {
        const firebasePosts = snap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        if (firebasePosts.length > 0) {
          firebasePosts.sort((a: any, b: any) => {
            const timeA = new Date(a.date || a.createdAt?.toDate?.() || 0).getTime();
            const timeB = new Date(b.date || b.createdAt?.toDate?.() || 0).getTime();
            return timeB - timeA;
          });
          setPosts(firebasePosts);
        } else {
          setPosts(staticBlogPosts);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('Using static fallback blog data:', err);
        setPosts(staticBlogPosts);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const categories = ['All', ...new Set(posts.map(post => post.category))];
  const isAll = activeCategory === 'All';

  const featuredPost = posts[0];

  const filteredPosts = posts.filter(post =>
    isAll ? true : post.category === activeCategory
  );

  const gridPosts = isAll
    ? filteredPosts.filter(post => post.id !== featuredPost?.id)
    : filteredPosts;

  return (
    <div className="bg-white" style={{ paddingTop: '120px', paddingBottom: '8rem', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container-custom max-w-6xl">

        {/* Header */}
        <div className="mb-10 max-w-3xl">
          <SectionTitle
            eyebrow="OUR BLOG"
            title="Stories & Insights"
            subtitle="Explore our latest articles, behind-the-scenes looks, and creative tips from our experts."
            align="left"
            gradient
          />
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-4 text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            <p className="font-outfit text-sm font-medium">Loading stories & insights...</p>
          </div>
        ) : (
          <>
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex overflow-x-auto scrollbar-hide justify-start gap-3 mb-12 px-1 py-2"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full font-outfit text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md shadow-orange-500/20'
                      : 'bg-white text-gray-500 border border-gray-200 hover:border-orange-300 hover:text-orange-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </motion.div>

            {/* Featured Post */}
            {isAll && featuredPost && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-16"
              >
                <Link
                  to={`/blog/${featuredPost.id}`}
                  className="group grid grid-cols-1 lg:grid-cols-2 rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white"
                >
                  <div className="relative h-64 lg:h-[420px] overflow-hidden bg-slate-100">
                    {featuredPost.mediaType === 'video' ? (
                      <video src={featuredPost.mediaUrl || featuredPost.coverImage} controls className="w-full h-full object-cover" />
                    ) : (
                      <img
                        src={featuredPost.coverImage || featuredPost.mediaUrl}
                        alt={featuredPost.title}
                        onError={(event) => { event.currentTarget.src = fallbackImages[0]; }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[11px] font-outfit font-bold uppercase tracking-widest shadow-md">
                        Featured
                      </span>
                    </div>
                  </div>

                  <div className="p-8 lg:p-10 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 font-inter mb-4">
                      <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-600 font-outfit font-semibold uppercase tracking-wide text-[10px]">
                        {featuredPost.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(featuredPost.date)}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {featuredPost.readTime}
                      </div>
                    </div>

                    <h2 className="text-2xl lg:text-3xl font-outfit font-bold text-gray-900 mb-4 leading-tight group-hover:text-orange-600 transition-colors">
                      {featuredPost.title}
                    </h2>

                    <p className="text-gray-500 font-inter leading-relaxed mb-6 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                      <div className="flex items-center gap-2.5">
                        {featuredPost.author?.avatar ? (
                          <img src={featuredPost.author.avatar} alt={featuredPost.author?.name} onError={(event) => { event.currentTarget.src = fallbackAvatar; }} className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                        )}
                        <span className="text-sm font-outfit font-semibold text-gray-700">{featuredPost.author?.name || 'Pixoriva Team'}</span>
                      </div>
                      <span className="flex items-center gap-1.5 text-sm font-outfit font-bold text-orange-600 group-hover:gap-2.5 transition-all">
                        Read Story <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Section Label */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-8 h-px bg-orange-500" />
              <span className="text-[11px] font-outfit font-black uppercase tracking-[0.2em] text-orange-600">
                {isAll ? 'Latest Articles' : activeCategory}
              </span>
              <div className="w-8 h-px bg-orange-500" />
            </div>

            {/* Blog Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {gridPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className="group flex flex-col rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                  >
                    {/* Image or Video */}
                    <Link to={`/blog/${post.id}`} className="relative aspect-[16/10] overflow-hidden block bg-slate-100">
                      {post.mediaType === 'video' ? (
                        <video src={post.mediaUrl || post.coverImage} className="w-full h-full object-cover" />
                      ) : (
                        <img
                          src={post.coverImage || post.mediaUrl}
                          alt={post.title}
                          onError={(event) => { event.currentTarget.src = fallbackImages[(index + 1) % fallbackImages.length]; }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-outfit text-gray-700 font-semibold shadow-sm">
                          {post.category}
                        </span>
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs text-gray-400 font-inter mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-orange-500" />
                          {formatDate(post.date)}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          {post.readTime}
                        </div>
                      </div>

                      <Link to={`/blog/${post.id}`}>
                        <h2 className="text-lg font-outfit font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                          {post.title}
                        </h2>
                      </Link>

                      <p className="text-gray-500 text-sm font-inter leading-relaxed mb-5 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          {post.author?.avatar ? (
                            <img src={post.author.avatar} alt={post.author?.name} onError={(event) => { event.currentTarget.src = fallbackAvatar; }} className="w-7 h-7 rounded-full object-cover" />
                          ) : (
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                              <User className="w-3.5 h-3.5 text-white" />
                            </div>
                          )}
                          <span className="text-xs font-outfit text-gray-600">{post.author?.name || 'Pixoriva Team'}</span>
                        </div>
                        <Link
                          to={`/blog/${post.id}`}
                          className="flex items-center gap-1 text-xs font-outfit font-semibold text-orange-600 group-hover:gap-2 transition-all"
                        >
                          Read More <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {gridPosts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-400 font-inter text-lg">No posts found in this category.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
