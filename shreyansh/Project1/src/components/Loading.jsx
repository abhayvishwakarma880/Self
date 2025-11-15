import React from "react";

function Loading() {
  return (
    <div className="w-full f-full flex justify-center items-center">
      
      
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <div className="relative">
        {/* Hexagon container with rotating effect */}
        <div className="relative w-40 h-40">
          {/* Outer hexagon rings */}
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '3s' }}>
            <div className="w-full h-full border-4 border-emerald-400 opacity-40" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}></div>
          </div>
          
          <div className="absolute inset-4 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }}>
            <div className="w-full h-full border-4 border-cyan-400 opacity-60" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}></div>
          </div>
          
          <div className="absolute inset-8 animate-spin" style={{ animationDuration: '1.5s' }}>
            <div className="w-full h-full border-4 border-purple-400 opacity-80" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}></div>
          </div>
          
          {/* Center glowing orb */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full animate-pulse shadow-2xl shadow-purple-500/50"></div>
          </div>
        </div>
        
        {/* Floating particles */}
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-emerald-400 rounded-full animate-bounce shadow-lg shadow-emerald-400/50" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-10 right-0 w-2 h-2 bg-cyan-400 rounded-full animate-bounce shadow-lg shadow-cyan-400/50" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute bottom-10 right-0 w-2 h-2 bg-purple-400 rounded-full animate-bounce shadow-lg shadow-purple-400/50" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-pink-400 rounded-full animate-bounce shadow-lg shadow-pink-400/50" style={{ animationDelay: '0.6s' }}></div>
        <div className="absolute bottom-10 left-0 w-2 h-2 bg-yellow-400 rounded-full animate-bounce shadow-lg shadow-yellow-400/50" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute top-10 left-0 w-2 h-2 bg-emerald-400 rounded-full animate-bounce shadow-lg shadow-emerald-400/50" style={{ animationDelay: '1s' }}></div>
      </div>
      
      {/* Loading text with dots animation */}
      <div className="mt-20 flex items-center gap-1">
        <p className="text-cyan-400 text-gr text-2xl font-bold tracking-wider ">LOADING</p>
        <span className="text-cyan-400 text-2xl font-bold animate-pulse">.</span>
        <span className="text-purple-400 text-2xl font-bold animate-pulse" style={{ animationDelay: '0.2s' }}>.</span>
        <span className="text-pink-400 text-2xl font-bold animate-pulse" style={{ animationDelay: '0.4s' }}>.</span>
      </div>
    </div>

    </div>
  );
}

export default Loading;
