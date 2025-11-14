/**
 * 从指定服务器获取频道和消息数据
 * @returns {Promise<Array>} 频道数组（含消息列表）
 */
export const fetchChannels = async () => {
  try {
    const response = await fetch('https://messenger-ae5085.gitlab.io/messages.json');
    // 检查请求状态，非200则抛出错误
    if (!response.ok) throw new Error(`请求失败：${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('数据加载失败：', error);
    alert('无法获取服务器数据，请检查网络连接后重试');
    return [];
  }
};