import React from 'react';
import { INSTITUTION } from '../data/mockData';

export const Footer: React.FC = () => (
  <footer className="bg-brand-700 text-white">
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
      <p className="text-sm font-medium text-white/95">
        © {INSTITUTION.fullName}
      </p>
    </div>
  </footer>
);
