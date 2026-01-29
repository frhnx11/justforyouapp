import { useState } from 'react';
import BackgroundAnimation from './BackgroundAnimation';
import Navbar from './Navbar';
import ChatInput from './ChatInput';
import Sidebar from './Sidebar';

export default function LandingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSend = (message) => {
    console.log('Sending prompt:', message);
    // TODO: Handle the prompt submission
  };

  return (
    <div className="min-h-screen relative">
      <BackgroundAnimation />
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="pt-28 pb-16 px-6 min-h-screen flex flex-col">
        <div className="w-full max-w-sm mx-auto flex-1 flex flex-col">

          {/* Hero Section */}
          <div className="mt-16 mb-auto">
            <h1 className="font-nightshift text-[3rem] leading-tight text-pink-500 text-center mb-4">
              Just For You
            </h1>
            <p className="text-center text-slate-500 text-[15px] leading-relaxed">
              Create a personalized page for someone you love. Built with AI in seconds.
            </p>
          </div>

          {/* Chat Input */}
          <div className="mb-28">
            <ChatInput onSend={handleSend} />
          </div>

        </div>
      </div>
    </div>
  );
}
