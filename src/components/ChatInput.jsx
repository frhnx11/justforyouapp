import { useState } from 'react';

export default function ChatInput({ onSend }) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSend?.(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white/50 backdrop-blur-xl rounded-3xl border border-white/60 shadow-lg shadow-slate-200/30 overflow-hidden">
        {/* Text Input Area */}
        <div className="p-4 pb-2">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe the page you want to create..."
            rows={4}
            className="w-full bg-transparent text-slate-700 placeholder-slate-400 text-[15px] leading-relaxed resize-none focus:outline-none"
          />
        </div>

        {/* Bottom Toolbar */}
        <div className="px-4 pb-4 pt-2 flex items-center justify-between">
          {/* Attachment Button */}
          <button
            onClick={() => console.log('Attach media')}
            className="p-2.5 rounded-xl hover:bg-slate-100/80 active:bg-slate-200/80 transition-colors"
          >
            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className={`p-3 rounded-xl transition-all ${
              message.trim()
                ? 'bg-pink-500 hover:bg-pink-600 active:scale-95 shadow-lg shadow-pink-500/30'
                : 'bg-slate-200 cursor-not-allowed'
            }`}
          >
            <svg className={`w-5 h-5 ${message.trim() ? 'text-white' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Helper Text */}
      <p className="text-center text-slate-400 text-xs mt-4">
        Add photos, videos, or describe your perfect gift page
      </p>
    </div>
  );
}
