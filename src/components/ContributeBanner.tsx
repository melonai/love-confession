import React from 'react';
import './ContributeBanner.css';

/**
 * 投稿横幅组件
 * 这是一个展示投稿信息的横幅组件，包含：
 * - 黄色背景和装饰星星
 * - "我要投稿"大标题
 * - "截我立刻发布"蓝色按钮
 * - "极客搞钱 jkgq.com"紫色标签
 * - VIP徽章
 */
const ContributeBanner: React.FC = () => {
  /**
   * 处理按钮点击事件
   * 当用户点击"截我立刻发布"按钮时触发
   */
  const handlePublishClick = () => {
    // 这里可以添加实际的发布逻辑，比如跳转到联系页面或打开对话框
    alert('联系我们立即发布您的投稿！');
  };

  /**
   * 处理网站标签点击事件
   * 当用户点击"极客搞钱"标签时触发
   */
  const handleWebsiteClick = () => {
    // 打开新窗口访问网站
    window.open('https://jkgq.com', '_blank');
  };

  return (
    <div className="contribute-banner">
      {/* 装饰星星元素 */}
      <div className="star star-1">✦</div>
      <div className="star star-2">✦</div>
      <div className="star star-3">✦</div>
      <div className="star star-4">✦</div>
      
      {/* 网站标签 - 右上角紫色标签 */}
      <div className="website-label" onClick={handleWebsiteClick}>
        <span>极客搞钱 jkgq.com</span>
        <div className="label-arrow"></div>
      </div>
      
      {/* 主要内容区域 */}
      <div className="banner-content">
        {/* 左侧装饰图形 */}
        <div className="left-decoration">
          <div className="decoration-shape"></div>
        </div>
        
        {/* 中央标题区域 */}
        <div className="title-section">
          <h1 className="main-title">我要投稿</h1>
          
          {/* 蓝色发布按钮 */}
          <button className="publish-button" onClick={handlePublishClick}>
            <span>截我立刻发布 &gt;&gt;&gt;</span>
          </button>
        </div>
        
        {/* 右侧VIP徽章 */}
        <div className="vip-badge">
          <div className="crown-icon">♔</div>
          <span className="vip-text">VIP</span>
        </div>
      </div>
    </div>
  );
};

export default ContributeBanner;