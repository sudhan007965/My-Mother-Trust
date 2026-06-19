import { useState } from 'react';
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, X, Megaphone, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { usePosts, useAnnouncements } from '../hooks/useSupabase';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const priorityIcons: Record<string, any> = {
  urgent: AlertTriangle,
  high: AlertCircle,
  normal: Megaphone,
  low: Info,
};

const priorityColors: Record<string, string> = {
  urgent: 'bg-red-50 border-red-200 text-red-700',
  high: 'bg-orange-50 border-orange-200 text-orange-700',
  normal: 'bg-blue-50 border-blue-200 text-blue-700',
  low: 'bg-gray-50 border-gray-200 text-gray-600',
};

export default function LatestUpdates() {
  const { posts, loading: postsLoading } = usePosts();
  const { announcements, loading: annLoading } = useAnnouncements();
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const displayPosts = posts.slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Stay Informed
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Latest Updates
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            News, events, and announcements from My Mother Trust.
          </p>
        </div>

        {/* Announcements banner */}
        {!annLoading && announcements.length > 0 && (
          <div className="mb-10 space-y-3">
            {announcements.slice(0, 3).map((ann) => {
              const Icon = priorityIcons[ann.priority] || Megaphone;
              return (
                <div
                  key={ann.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border ${priorityColors[ann.priority] || priorityColors.normal} transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{ann.title}</p>
                    <p className="text-sm opacity-80 mt-0.5">{ann.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Posts grid */}
        {postsLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : displayPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPosts.map((post, i) => (
              <article
                key={post.id}
                className={`group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
                onClick={() => setSelectedPost(post)}
              >
                {post.image_url ? (
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={post.image_url}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Calendar className="w-10 h-10 text-primary/30" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-light text-primary font-semibold uppercase tracking-wide">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.published_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
                    {post.excerpt || post.content}
                  </p>
                  <div className="flex items-center gap-1 mt-4 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No updates yet. Check back soon!</p>
          </div>
        )}
      </div>

      {/* Post detail modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedPost.image_url && (
              <div className="aspect-video bg-gray-100">
                <img src={selectedPost.image_url} alt={selectedPost.title} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] px-3 py-1 rounded-full bg-light text-primary font-semibold uppercase tracking-wide">
                  {selectedPost.category}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(selectedPost.published_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                {selectedPost.author_name && (
                  <span className="text-xs text-gray-400">by {selectedPost.author_name}</span>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedPost.title}</h2>
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                {selectedPost.content}
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="mt-8 inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-dark transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
