import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { AuthProvider } from '@asgardeo/auth-react';
import './index.css';

const config = {
  signInRedirectURL: "http://localhost:5173",
  signOutRedirectURL: "http://localhost:5173",
  clientID: "YOUR_ASGARDEO_CLIENT_ID", // From Asgardeo Console
  baseUrl: "https://api.asgardeo.io/t/YOUR_ORG_NAME", // e.g., https://api.asgardeo.io/t/myorg
  scope: ["openid", "profile"]
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider config={config}>
      <App />
    </AuthProvider>
  </React.StrictMode>,
);