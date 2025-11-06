import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import ForgotPassword from './ForgotPassword';

const AuthContainer = ({ onAuthenticated }) => {
     const [currentView, setCurrentView] = useState('login');

     const handleLogin = (user) => {
          onAuthenticated(user);
     };

     const handleSignup = (user) => {
          onAuthenticated(user);
     };

     const renderCurrentView = () => {
          switch (currentView) {
               case 'login':
                    return (
                         <Login
                              onLogin={handleLogin}
                              onSwitchToSignup={() => setCurrentView('signup')}
                              onSwitchToForgotPassword={() => setCurrentView('forgot')}
                         />
                    );
               case 'signup':
                    return (
                         <Signup
                              onSignup={handleSignup}
                              onSwitchToLogin={() => setCurrentView('login')}
                         />
                    );
               case 'forgot':
                    return (
                         <ForgotPassword
                              onSwitchToLogin={() => setCurrentView('login')}
                         />
                    );
               default:
                    return null;
          }
     };

     return (
          <div className="auth-container">
               {renderCurrentView()}
          </div>
     );
};

export default AuthContainer;