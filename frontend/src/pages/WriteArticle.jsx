import React from 'react'
import { Outlet } from 'react-router-dom'

const WriteArticle = () => {
  return (
    <div>
      <h1>WriteArticle</h1>
      <Outlet/>
    </div>
  )
}

export default WriteArticle
