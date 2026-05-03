// index.js
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store/store';

// Suppress ResizeObserver loop error (harmless TinyMCE/layout quirk) so React overlay does not show
const prevOnError = window.onerror;
window.onerror = function (message, source, lineno, colno, error) {
  if (String(message).includes('ResizeObserver loop')) return true;
  if (prevOnError) return prevOnError(message, source, lineno, colno, error);
  return false;
};
window.addEventListener('error', function (e) {
  if (e.message && e.message.includes('ResizeObserver loop')) {
    e.stopImmediatePropagation();
    e.preventDefault();
  }
}, true);

AOS.init();

ReactDOM.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>,
  document.getElementById('root')
);
