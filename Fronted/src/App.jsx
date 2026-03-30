import React from 'react'
import { Route, Routes } from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Post from './pages/Post'
import Home from './pages/Home'

const App = () => {
  return (
    <div>
      <Routes>
         <Route path='/' element={<Home/>} />
        <Route path='/create-post' element={<CreatePost/>} />
        <Route path='/post' element={<Post/>}/>
      </Routes>
    </div>
  )
}

export default App
