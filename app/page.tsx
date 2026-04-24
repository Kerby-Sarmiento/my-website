import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#06090f] text-white font-sans">
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-3 bg-[#0b0e14] border-b border-gray-800">
        <div className="flex items-center gap-6">
          {/* Simple logo placeholder for Modd.io */}
          <div className="font-bold text-xl tracking-tighter cursor-pointer">
            modd.io
          </div>
          <div className="hidden md:flex gap-5 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">Create</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
          </div>
        </div>
        <button className="bg-[#2563eb] hover:bg-blue-600 px-4 py-1.5 rounded text-sm font-semibold transition-all">
          Sign In
        </button>
      </nav>

      {/* Main Sign In Section */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[440px] p-10 bg-[#0b0e14] rounded-2xl border border-gray-800/50 shadow-2xl">
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Sign In</h1>
            <p className="text-gray-500 text-sm">Sign in to your Moddio SDK account</p>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Email or Username"
              className="w-full px-4 py-3 bg-[#161b22] border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-gray-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 bg-[#161b22] border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-gray-500"
            />
            <button
              type="submit"
              className="w-full py-3 bg-[#2563eb] hover:bg-blue-600 text-white font-bold rounded-lg transition-all duration-200 mt-2"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#0b0e14] px-3 text-gray-500">or</span>
            </div>
          </div>

          {/* Discord Login */}
          <button
            className="w-full flex items-center justify-center gap-3 py-3 bg-[#5865f2] hover:bg-[#4e5ac7] text-white font-bold rounded-lg transition-colors duration-200"
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            Sign in with Discord
          </button>

          <p className="mt-8 text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <a href="#" className="text-blue-500 hover:text-blue-400 font-medium transition-colors">Sign up</a>
          </p>
        </div>
      </main>
    </div>
  );
}