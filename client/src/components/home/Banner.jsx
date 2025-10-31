import React from 'react';
import { Sparkles, ArrowRight, Play, Star, Zap, CheckCircle2, TrendingUp } from 'lucide-react';

// Banner Component
const Banner = () => (
  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
    <div className="max-w-7xl mx-auto px-6 py-3">
      <div className="flex items-center justify-center gap-3 text-sm animate-fade-in">
        <span className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-3 py-1 rounded-full font-semibold text-xs animate-bounce-slow">
          NEW
        </span>
        <span className="text-gray-700 font-medium hover:text-amber-600 transition-all duration-300 cursor-pointer hover:scale-105 inline-block">
          Advanced AI Writing Assistant Now Available ✨
        </span>
      </div>
    </div>
  </div>
);

export default Banner;