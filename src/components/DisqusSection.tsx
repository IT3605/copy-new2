import React, { useState, useEffect } from 'react';
import { DiscussionEmbed, CommentCount } from 'disqus-react';
import { MessageSquare, ShieldAlert, MessageCircle, ExternalLink, RefreshCw, AlertCircle, Send, CheckCircle2 } from 'lucide-react';

interface DisqusSectionProps {
  article?: {
    url: string;
    id: string;
    title: string;
  };
}

export const DisqusSection: React.FC<DisqusSectionProps> = ({ article }) => {
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [localComments, setLocalComments] = useState<Array<{ id: string; author: string; text: string; time: string }>>([
    {
      id: 'c1',
      author: 'NodeOperator_Zurich',
      text: 'Relay node #node-ch-01 status updated to AES-256-GCM. Latency verified at 18ms.',
      time: '10 mins ago'
    },
    {
      id: 'c2',
      author: 'SecurityAuditor_IS',
      text: 'Icelandic shield node active. Disqus forum connected to shortname spy-4.',
      time: '25 mins ago'
    }
  ]);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');

  // Standardize article URL to an absolute valid HTTPS URL for Disqus
  const currentArticle = article || {
    url: typeof window !== 'undefined' 
      ? `${window.location.origin}/nodes/spy-4-article-01`
      : 'https://offshore-routing-platform.com/nodes/spy-4-article-01',
    id: 'spy-4-article-01',
    title: 'Offshore Routing Platform Audit & Security Discussions'
  };

  const shortname = 'spy-4';

  const disqusConfig = {
    url: currentArticle.url,
    identifier: currentArticle.id,
    title: currentArticle.title,
    language: 'en'
  };

  const commentCountConfig = {
    url: currentArticle.url,
    identifier: currentArticle.id,
    title: currentArticle.title
  };

  // Monitor for script load blocks or iframe cookie issues
  useEffect(() => {
    setLoadError(false);
    const timer = setTimeout(() => {
      // Check if disqus_thread is empty or blocked
      const threadEl = document.getElementById('disqus_thread');
      if (threadEl && threadEl.children.length === 0) {
        setLoadError(true);
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [currentArticle.id, reloadKey]);

  const handleAddLocalComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    setLocalComments([
      ...localComments,
      {
        id: `local-${Date.now()}`,
        author: authorName.trim() || 'Anonymous Operator',
        text: newComment.trim(),
        time: 'Just now'
      }
    ]);
    setNewComment('');
  };

  return (
    <div id="disqus-forum-container" className="mt-8 border border-zinc-800 bg-zinc-900/80 rounded-xl p-6 shadow-2xl backdrop-blur-sm">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-800 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-950/80 border border-red-800/60 text-red-400">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-zinc-100 tracking-wide font-mono">
              SECURITY AUDIT & DISQUS COMMUNITY FORUM
            </h3>
            <p className="text-xs text-zinc-400">
              Disqus Shortname: <code className="text-red-400 font-mono bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-800">{shortname}</code> | Target: <span className="text-zinc-300 font-mono">{currentArticle.id}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* CommentCount Component */}
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-md bg-zinc-800 text-zinc-200 border border-zinc-700">
            <MessageCircle className="w-4 h-4 text-red-400" />
            <CommentCount shortname={shortname} config={commentCountConfig}>
              Comments
            </CommentCount>
          </span>

          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-red-950/80 text-red-300 border border-red-800/60 flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5" />
            Disqus Active ({shortname})
          </span>

          <button
            onClick={() => setReloadKey(prev => prev + 1)}
            className="p-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition"
            title="Reload Disqus Embed"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Disqus Embed Box */}
      <div className="bg-zinc-950/90 p-5 rounded-lg border border-zinc-800 relative min-h-[320px]">
        {/* Render disqus-react DiscussionEmbed */}
        <div key={`disqus-embed-${reloadKey}-${currentArticle.id}`}>
          <DiscussionEmbed shortname={shortname} config={disqusConfig} />
        </div>

        {/* Info banner & troubleshooting notice */}
        {loadError && (
          <div className="mt-4 p-4 rounded-lg bg-amber-950/40 border border-amber-800/60 text-amber-200 text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold font-mono">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              Disqus Script Loading Notice (Third-Party Cookies / Domain Sandbox)
            </div>
            <p className="text-amber-300/90 leading-relaxed">
              If the Disqus widget above displays an iframe block, origin restriction, or requires cookie acceptance, ensure third-party cookies are enabled or open the app directly. You can also post using the internal fallback channel below.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={`https://disqus.com/home/forums/${shortname}/`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-900/60 hover:bg-amber-800/80 text-amber-100 text-xs font-mono border border-amber-700 transition"
              >
                Open {shortname} on Disqus.com <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Backup / Direct Operator Discussion Form for Immediate Testing */}
      <div className="mt-6 pt-6 border-t border-zinc-800 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-zinc-300 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Operator Live Chat Sync
          </h4>
          <span className="text-[10px] font-mono text-zinc-500">Local Channel Backup</span>
        </div>

        <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
          {localComments.map((comment) => (
            <div key={comment.id} className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800 text-xs font-mono">
              <div className="flex items-center justify-between text-zinc-400 mb-1">
                <span className="text-red-400 font-semibold">{comment.author}</span>
                <span className="text-[10px] text-zinc-500">{comment.time}</span>
              </div>
              <p className="text-zinc-200 leading-relaxed">{comment.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddLocalComment} className="flex flex-col sm:flex-row gap-2 pt-2">
          <input
            type="text"
            placeholder="Operator Handle (e.g. Node_42)"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-100 focus:outline-none focus:border-red-500 sm:w-48"
          />
          <input
            type="text"
            placeholder="Write a message to node network..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-100 focus:outline-none focus:border-red-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-red-800 hover:bg-red-700 text-white rounded-lg text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition shadow-lg shadow-red-950/50"
          >
            <Send className="w-3.5 h-3.5" />
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

