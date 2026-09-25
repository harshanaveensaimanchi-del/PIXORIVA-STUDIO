import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Share2, Globe, MessageCircle, Link as LinkIcon, User, Quote } from 'lucide-react';
import { blogPosts } from '../data/blog';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const postIndex = blogPosts.findIndex(p => p.id === id);
  const post = blogPosts[postIndex];

  // For pagination
  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;

  // Sidebar & bottom section
  const popularPosts = blogPosts.filter(p => p.id !== id).slice(0, 2);
  const relatedPosts = blogPosts.filter(p => p.id !== id).slice(0, 4);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-outfit font-black text-gray-900 mb-4">Post Not Found</h1>
        <p className="text-gray-500 mb-8 font-inter">The article you're looking for doesn't exist or has been removed.</p>
        <button 
          onClick={() => navigate('/blog')}
          className="px-8 py-3 rounded-lg bg-[#6C5CE7] text-white font-outfit font-bold hover:bg-[#5A4BD1] transition-colors"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', { 
    day: 'numeric', month: 'short', year: 'numeric' 
  });

  return (
    <article className="blogpost-page min-h-screen bg-white pt-32 pb-24 font-inter">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* ── Header ── */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-8"
        >
          <p className="text-sm text-gray-400 mb-4 font-outfit">
            {formattedDate}
            <span className="mx-2">·</span>
            by <span className="text-gray-700 font-medium">{post.author.name}</span>
          </p>

          <h1 className="text-3xl md:text-[2.75rem] font-outfit font-bold text-gray-900 leading-tight mb-4">
            {post.title}
          </h1>

          <p className="text-gray-500 text-base md:text-lg leading-relaxed">
            {post.excerpt}
          </p>
        </motion.div>

        {/* ── Cover Image ── */}
        <motion.div 
          initial={{ opacity: 0, y: 16 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-3xl h-[420px] mb-6 overflow-hidden rounded-xl"
        >
          <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* ── Tags ── */}
        <div className="flex flex-wrap gap-3 mb-14 max-w-3xl">
          <span className="px-4 py-1.5 rounded-full border border-gray-300 text-sm font-outfit text-gray-600 hover:bg-gray-50 transition-colors cursor-default">
            {post.category}
          </span>
          <span className="px-4 py-1.5 rounded-full border border-gray-300 text-sm font-outfit text-gray-600 hover:bg-gray-50 transition-colors cursor-default">
            Creative
          </span>
          <span className="px-4 py-1.5 rounded-full border border-gray-300 text-sm font-outfit text-gray-600 hover:bg-gray-50 transition-colors cursor-default">
            Studio
          </span>
        </div>

        {/* ══════════════ Two-Column Layout ══════════════ */}
        <div className="flex flex-col lg:flex-row gap-16">

          {/* ── Left Column — Article Body ── */}
          <div className="flex-1 lg:max-w-[65%]">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.5, delay: 0.2 }}
              className="blogpost-content mb-16"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Author + Social */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-8 border-y border-gray-200 mb-8 gap-6">
              <div className="flex items-center gap-3">
                {post.author.avatar ? (
                  <img src={post.author.avatar} alt={post.author.name} className="w-11 h-11 rounded-full object-cover" />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#6C5CE7] flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
                <span className="text-gray-900 font-outfit font-semibold">{post.author.name}</span>
              </div>

              <div className="flex items-center gap-2">
                <button className="w-9 h-9 rounded-full bg-[#6C5CE7] flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <MessageCircle className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-full bg-[#E1306C] flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <Globe className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-full bg-[#0077B5] flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <LinkIcon className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-full bg-[#1DA1F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Prev / Next */}
            <div className="flex items-center justify-between">
              {prevPost ? (
                <Link 
                  to={`/blog/${prevPost.id}`} 
                  className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 font-outfit text-sm transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous article
                </Link>
              ) : <div />}

              {nextPost ? (
                <Link 
                  to={`/blog/${nextPost.id}`} 
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6C5CE7] text-white font-outfit text-sm font-medium hover:bg-[#5A4BD1] transition-colors"
                >
                  Next article <ArrowRight className="w-4 h-4" />
                </Link>
              ) : <div />}
            </div>
          </div>

          {/* ── Right Column — Sidebar ── */}
          <aside className="lg:w-[35%]">
            <div className="sticky top-32 space-y-12">

              {/* Quote Block */}
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <Quote className="w-8 h-8 text-[#6C5CE7] mb-4" />
                <p className="text-gray-700 italic leading-relaxed mb-4 text-[15px]">
                  "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores."
                </p>
                <p className="text-sm text-gray-400 font-outfit">— {post.author.name}</p>
              </div>

              {/* Popular Posts */}
              <div>
                <h3 className="text-xl font-outfit font-bold text-gray-900 mb-6">Popular post</h3>
                <div className="space-y-8">
                  {popularPosts.map(pp => (
                    <Link key={pp.id} to={`/blog/${pp.id}`} className="flex gap-4 group">
                      <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0">
                        <img 
                          src={pp.coverImage} 
                          alt={pp.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-400 mb-1 font-outfit">
                          {new Date(pp.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                          {' · '}by <span className="text-gray-600">{pp.author.name}</span>
                        </p>
                        <h4 className="text-sm font-outfit font-bold text-gray-900 group-hover:text-[#6C5CE7] transition-colors line-clamp-2 leading-snug">
                          {pp.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Sidebar Featured Post Card */}
              {popularPosts[0] && (
                <Link to={`/blog/${popularPosts[0].id}`} className="block group">
                  <div className="rounded-xl overflow-hidden mb-4 h-48">
                    <img 
                      src={popularPosts[0].coverImage} 
                      alt={popularPosts[0].title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mb-2 font-outfit">
                    {new Date(popularPosts[0].date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    {' · '}by <span className="text-gray-600">{popularPosts[0].author.name}</span>
                  </p>
                  <h4 className="text-lg font-outfit font-bold text-gray-900 group-hover:text-[#6C5CE7] transition-colors line-clamp-2 mb-2">
                    {popularPosts[0].title}
                  </h4>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                    {popularPosts[0].excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full border border-gray-300 text-xs font-outfit text-gray-600">
                      {popularPosts[0].category}
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </aside>

        </div>

        {/* ══════════════ More from this topic ══════════════ */}
        {relatedPosts.length > 0 && (
          <div className="mt-24 border-t border-gray-200 pt-12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-outfit font-bold text-gray-900">More from this topic</h3>
              <Link to="/blog" className="hidden md:inline-block text-[#6C5CE7] hover:underline transition-colors font-outfit text-sm font-medium">
                See All
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedPosts.map(rp => (
                <Link key={rp.id} to={`/blog/${rp.id}`} className="block group">
                  <div className="rounded-xl overflow-hidden h-40">
                    <img 
                      src={rp.coverImage} 
                      alt={rp.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-6 text-center md:hidden">
              <Link to="/blog" className="inline-block text-[#6C5CE7] font-outfit border border-[#6C5CE7] rounded-lg px-6 py-2 text-sm">
                See All
              </Link>
            </div>
          </div>
        )}

      </div>

      {/* ── Scoped styles for article content ── */}
      <style>{`
        .blogpost-content h2 {
          color: #111827;
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          margin-top: 2em;
          margin-bottom: 0.75em;
          font-size: 1.5rem;
          line-height: 1.3;
        }
        .blogpost-content h3 {
          color: #111827;
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          margin-top: 1.5em;
          margin-bottom: 0.6em;
          font-size: 1.25rem;
        }
        .blogpost-content p {
          color: #4B5563;
          font-family: 'Inter', sans-serif;
          line-height: 1.85;
          margin-bottom: 1.25em;
          font-size: 1rem;
        }
        .blogpost-content blockquote {
          border-left: 3px solid #6C5CE7;
          background-color: #F9FAFB;
          padding: 1.25em 1.5em;
          border-radius: 0 0.5rem 0.5rem 0;
          margin: 2em 0;
          color: #374151;
          font-style: italic;
          font-size: 1.1rem;
        }
        .blogpost-content ul,
        .blogpost-content ol {
          color: #4B5563;
          padding-left: 1.5em;
          margin-bottom: 1.25em;
        }
        .blogpost-content li {
          margin-bottom: 0.5em;
          line-height: 1.7;
        }
        .blogpost-content a {
          color: #6C5CE7;
          text-decoration: underline;
        }
      `}</style>
    </article>
  );
}
