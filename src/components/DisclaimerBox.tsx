import React from 'react'
import './DisclaimerBox.css'

/**
 * 重要声明框组件
 * 这个组件用于显示网站的重要声明和使用条款
 * 包含外层边框、标题和内容区域
 */
const DisclaimerBox: React.FC = () => {
  return (
    <fieldset className="disclaimer-outer">
      <legend className="disclaimer-legend">重要声明</legend>
      
      <fieldset className="disclaimer-inner">
        <p className="disclaimer-text">
          <span>本站所有内容仅供参考，分享出来是为了可以给大家提供新的思路。</span><br/>
          <span>本站一切资源不代表本站立场，并不代表本站赞同其观点和对其真实性负责。</span><br/>
          <span>互联网转载资源会有一些其他联系方式，请大家不要盲目相信，被骗本站概不负责！</span><br/>
          <span>本网站部分内容只做项目揭秘，无法一对一教学指导，每篇文章内都含项目全套的教程讲解，请仔细阅读。</span><br/>
          <span>本站分享的所有平台仅供展示，本站不对平台真实性负责，站长建议大家自己根据项目关键词自己选择平台。</span><br/>
          <span>因为文章发布时间和您阅读文章时间存在时间差，所以有些项目红利期可能已经过了，能不能赚钱需要自己判断。</span><br/>
          <span>本网站仅做资源分享，不做任何收益保障，创业公司上收费几百上千的项目我免费分享出来的，希望大家可以认真学习。</span><br/>
          <span>本站所有资料均来自互联网公开分享，并不代表本站立场，如不慎侵犯到您的版权利益，请联系本站删除，将及时处理！</span><br/>
          <span>联系方式微信：hjphjp0412或qqsd2024</span>
        </p>
        
        <hr className="disclaimer-divider" />
        
        <p className="disclaimer-text">
          <span>如果遇到</span>
          <span className="text-red">付费</span>
          <span>才可</span>
          <span className="text-cyan">观看</span>
          <span>的文章，建议升级</span>
          <span className="text-red">会员或者成为认证用户。</span>
          <span>全站所有资源</span>
          <span className="text-red">
            <span className="text-blue">任意下免费看</span>
          </span>
          <span>。</span>
          <span className="text-orange">本站资源少部分采用</span>
          <span className="text-lightblue">7z压缩，</span>
          <span className="text-cyan">为防止有人压缩软件不支持7z格式</span>
          <span className="text-purple">，7z</span>
          <span>解压，建议下载</span>
          <span className="text-purple"><em>7-zip</em></span>
          <span className="text-purple">，zip、rar</span>
          <span>解压，建议下载</span>
          <span className="text-purple"><em>WinRAR</em></span>
          <span>。</span>
        </p>
      </fieldset>
    </fieldset>
  )
}

export default DisclaimerBox