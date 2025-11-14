import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  // 用户名状态管理
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  /**
   * 登录表单提交处理
   * @param {React.FormEvent} e - 表单事件对象
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // 阻止表单默认刷新行为
    const trimmedName = username.trim();
    // 验证用户名非空
    if (trimmedName) {
      // 携带用户名跳转到频道列表页
      navigate('/channels', { state: { username: trimmedName } });
    } else {
      alert('请输入有效的用户名');
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>通讯应用登录</h2>
        <input
          type="text"
          placeholder="输入你的用户名"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="login-input"
        />
        <button type="submit" className="login-btn">登录</button>
      </form>
    </div>
  );
};

export default Login;