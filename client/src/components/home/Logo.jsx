import React from 'react';
import { Sparkles, ArrowRight, Play, Star, Zap, CheckCircle2, TrendingUp } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2 group cursor-pointer">
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-400 rounded-lg blur-md opacity-50 group-hover:opacity-100 transition-all duration-500 animate-pulse-slow"></div>
      <div className="relative bg-gradient-to-br from-amber-600 to-orange-600 p-2 rounded-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
        <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
      </div>
    </div>
    <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
      Resu.AI
    </span>
  </div>
);

export default Logo;