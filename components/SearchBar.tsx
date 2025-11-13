'use client';

import React from 'react';
import { Search, Mic } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showMic?: boolean;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search home-cooked meals…",
  showMic = false
}: SearchBarProps) {
  return (
    <div className="w-full flex items-center bg-white rounded-full px-4 py-3 shadow-sm border border-light-grey">
      <Search className="w-5 h-5 text-gray-400 mr-3" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 outline-none text-body"
      />
      {showMic && (
        <button className="ml-3">
          <Mic className="w-5 h-5 text-gray-400" />
        </button>
      )}
    </div>
  );
}
