import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import ChannelList from './components/ChannelList';
import MessageView from './components/MessageView';
import './App.css';

function App() {
  return (
    <Router>
      {/* 应用容器：统一控制布局 */}
      <div className="app-container">
        <Routes>
          {/* 路由配置：登录页为默认路由 */}
          <Route path="/" element={<Login />} />
          <Route path="/channels" element={<ChannelList />} />
          <Route path="/messages/:channelId" element={<MessageView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;