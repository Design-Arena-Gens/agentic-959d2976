'use client';

import React from 'react';

interface TagButtonProps {
  label: string;
  selected?: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

export default function TagButton({ label, selected = false, onClick, icon }: TagButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-full border-2 text-small font-medium
        transition-all duration-200
        ${selected
          ? 'bg-primary-orange border-primary-orange text-white'
          : 'bg-white border-light-grey text-text-dark hover:border-primary-orange'
        }
      `}
    >
      {icon && <span className="w-4 h-4">{icon}</span>}
      {label}
    </button>
  );
}
