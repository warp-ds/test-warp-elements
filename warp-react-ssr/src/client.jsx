import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { renderApp } from './App.jsx';

const root = document.getElementById('root');

if (root) {
  hydrateRoot(root, renderApp(BrowserRouter, {}));
}
