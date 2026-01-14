"use client";

import React from 'react';
import { Input, Button } from '../ui';
import { useThemeStore } from '../../store/themeStore';

export default function Topbar() {
  const [query, setQuery] = React.useState('');
  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <div className="flex items-center gap-4 w-full">
      <div className="flex-1 max-w-lg">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search applications, companies..."
          className=""
        />
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={toggleTheme}>
          {isDarkMode ? '🌞 Light' : '🌙 Dark'}
        </Button>
      </div>
    </div>
  );
}
