
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import './index.css'
import About from './About'
import Create from './Create'

import Snippets from './Snippets'
import View from './View'
import Locked from './Locked'
import Edit from './Edit'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/create" element={<Create/>}/>
         <Route path="/snippets" element={<Snippets/>}/>
         <Route path="/view/:id" element={<View/>}/>
         <Route path="/locked/:id" element={<Locked/>}/>
         <Route path="/edit/:id" element={<Edit/>}/>
      </Routes>

     

    </>
  )
}

export default App
