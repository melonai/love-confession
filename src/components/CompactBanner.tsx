import React from 'react';
import './CompactBanner.css';

/**
 * 紧凑横幅组件 - 用于显示投稿信息的小型横幅
 * 固定尺寸：855px x 315px，适合嵌入到页面的小区块中
 * 
 * 功能特点：
 * - 蓝色渐变背景，营造现代感
 * - 左侧红色丝带装饰和VIP卡片
 * - 主要文字内容居中显示
 * - 右侧橙色GO按钮
 * - 装饰性金币元素
 */
const CompactBanner: React.FC = () => {
  /**
   * 处理GO按钮点击事件
   * 这里可以添加跳转到投稿页面或其他相关操作
   */
  const handleGoClick = () => {
    console.log('GO按钮被点击了！');
    // 这里可以添加实际的跳转逻辑
    // 例如：window.location.href = '/submit';
  };

  return (
    <div className="compact-banner">
      {/* 左侧装饰区域 - 包含红色丝带和VIP卡片 */}
      <div className="left-decoration">
        {/* 红色丝带装饰 */}
        <div className="red-ribbon">
          {/* VIP卡片 */}
          <div className="vip-card">
            <span className="vip-text">VIP</span>
          </div>
        </div>
      </div>

      {/* 中间内容区域 - 主要文字信息 */}
      <div className="content-area">
        {/* 主标题 */}
        <h2 className="main-title">我要投稿</h2>
        {/* 副标题 */}
        <p className="subtitle">截我立刻发布</p>
      </div>

      {/* 右侧操作区域 - GO按钮和装饰元素 */}
      <div className="right-action">
        {/* 装饰金币 */}
        <div className="coin coin-1"></div>
        <div className="coin coin-2"></div>
        
        {/* GO按钮 */}
        <button className="go-button" onClick={handleGoClick}>
          GO
        </button>
      </div>
    </div>
  );
};

export default CompactBanner;