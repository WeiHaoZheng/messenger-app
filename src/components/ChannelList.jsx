import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchChannels } from '../api/fetchData';

const ChannelList = () => {
  // 状态管理：频道列表、加载状态
  const [channels, setChannels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  // 获取登录时传递的用户名，默认显示"访客"
  const currentUser = location.state?.username || '访客';

  /**
   * 组件挂载时加载频道数据
   * 依赖数组为空，仅执行一次
   */
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await fetchChannels();
      setChannels(data);
      setIsLoading(false);
    };

    loadData();
  }, []);

  /**
   * 点击频道跳转至对应消息视图
   * @param {Object} channel - 选中的频道对象
   */
  const goToMessageView = (channel) => {
    navigate(`/messages/${channel.id}`, {
      state: { username: currentUser, channel }
    });
  };

  // 加载中状态展示
  if (isLoading) {
    return <div className="loading">加载频道中...</div>;
  }

  return (
    <div className="channel-list-container">
      <h2>频道列表（当前用户：{currentUser}）</h2>
      <div className="channels-grid">
        {channels.length > 0 ? (
          // 遍历频道列表，渲染每个频道卡片
          channels.map((channel) => (
            <div
              key={channel.id} // 唯一标识，避免React警告
              className="channel-card"
              onClick={() => goToMessageView(channel)}
            >
              {/* 频道标识（名称前两个字母，增加非空判断） */}
<div className="channel-logo">
  {channel.name ? channel.name.substring(0, 2).toUpperCase() : "NA"}
</div>
              <p className="channel-name">{channel.name}</p>
            </div>
          ))
        ) : (
          <p className="no-channels">暂无可用频道</p>
        )}
      </div>
    </div>
  );
};

export default ChannelList;