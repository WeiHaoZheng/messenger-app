import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const MessageView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // 从路由状态中获取用户名和当前频道数据
  const { username, channel } = location.state;
  // 新消息输入内容状态
  const [newMessage, setNewMessage] = useState('');

  /**
   * 判断消息是否为当前登录用户发送
   * @param {string} sender - 消息发送者用户名
   * @returns {boolean} 是否为当前用户
   */
  const isCurrentUser = (sender) => sender === username;

  /**
   * 返回频道列表页
   */
  const goBack = () => {
    navigate('/channels', { state: { username } });
  };

  return (
    <div className="message-view-container">
      {/* 头部：返回按钮 + 频道名称 */}
      <header className="message-header">
        <button onClick={goBack} className="back-btn">←</button>
        <h2>频道：{channel.name}</h2>
      </header>

      {/* 消息列表区域 */}
      <div className="messages-list">
        {channel.messages.length > 0 ? (
          channel.messages.map((msg) => (
            <div
              key={msg.id} // 消息唯一标识
              className={`message-bubble ${isCurrentUser(msg.sender) ? 'right' : 'left'}`}
            >
              {/* 非当前用户消息显示发送者名称 */}
              {!isCurrentUser(msg.sender) && (
                <span className="message-sender">{msg.sender}</span>
              )}
              <p className="message-text">{msg.text}</p>
              <span className="message-time">{msg.timestamp}</span>
            </div>
          ))
        ) : (
          <p className="no-messages">该频道暂无消息</p>
        )}
      </div>

      {/* 消息输入区域 */}
      <div className="message-input-container">
        <input
          type="text"
          placeholder="输入新消息..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="message-input"
        />
        {/* 输入为空时禁用发送按钮 */}
        <button className="send-btn" disabled={!newMessage.trim()}>
          发送
        </button>
      </div>
    </div>
  );
};

export default MessageView;