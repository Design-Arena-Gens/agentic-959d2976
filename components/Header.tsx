'use client';

import React from 'react';
import { ArrowLeft, Share2, Heart } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showShare?: boolean;
  showFavorite?: boolean;
  onBack?: () => void;
  onShare?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
}

export default function Header({
  title,
  showBack = false,
  showShare = false,
  showFavorite = false,
  onBack,
  onShare,
  onFavorite,
  isFavorite = false
}: HeaderProps) {
  return (
    <header className="sticky top-0 bg-warm-white z-40 px-4 py-4 flex items-center justify-between border-b border-light-grey">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack}
            className="p-2 hover:bg-light-grey rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-text-dark" />
          </button>
        )}
        {title && (
          <h1 className="text-h1 text-text-dark">{title}</h1>
        )}
      </div>

      <div className="flex items-center gap-2">
        {showFavorite && (
          <button
            onClick={onFavorite}
            className="p-2 hover:bg-light-grey rounded-full transition-colors"
          >
            <Heart className={`w-6 h-6 ${isFavorite ? 'fill-error-red text-error-red' : 'text-text-dark'}`} />
          </button>
        )}
        {showShare && (
          <button
            onClick={onShare}
            className="p-2 hover:bg-light-grey rounded-full transition-colors"
          >
            <Share2 className="w-6 h-6 text-text-dark" />
          </button>
        )}
      </div>
    </header>
  );
}
