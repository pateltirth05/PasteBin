
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import './index.css'
import About from './About'
import Create from './Create'

import Snippets from './Snippets'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/create" element={<Create/>}/>
         <Route path="/snippets" element={<Snippets/>}/>
      </Routes>

     

    </>
  )
}

export default App
