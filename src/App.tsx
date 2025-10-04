import React from 'react'
import './App.css'
import ConfessionApp from './components/ConfessionApp'

/**
 * 应用程序的主组件
 * 这是整个React应用的根组件，现在专门用于表白应用
 */
function App() {
  return (
    <div className="App">
      {/* 表白应用组件 - 这是整个表白流程的入口 */}
      <ConfessionApp />
    </div>
  )
}

export default App