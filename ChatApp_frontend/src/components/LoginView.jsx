import { useState } from 'react';
import ChatlyLogo from './ChatlyLogo';

const LoginView = ({ onLogin }) => {
  const [inputName, setInputName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputName.trim()) {
      onLogin(inputName.trim());
    }
  };

  return (
    <div className="login-page">
      <div className="logo-icon">
        <ChatlyLogo size={78} />
      </div>
      <h1>Welcome Chatly</h1>
      <p>Sign in with a nickname to start chatting</p>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-field">
          <label htmlFor="nickname-input">Nickname</label>
          <input
            id="nickname-input"
            type="text"
            placeholder="Enter your nickname"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            autoFocus
            required
          />
        </div>
        <button type="submit">Enter Lobby</button>
      </form>
    </div>
  );
};

export default LoginView;
