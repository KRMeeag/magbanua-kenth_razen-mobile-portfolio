import React from 'react';
import { ThemeProvider } from './src/context/ThemeContext';
import HomePage from './src/pages/HomePage';

export default function App() {
  return (
    <ThemeProvider>
      <HomePage />
    </ThemeProvider>
  );
}
