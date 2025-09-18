import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes ,Route} from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Addpage from './components/Addpage'
import Viewpage from './components/Viewpage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/add' element={<Addpage />} />
        <Route path='/view' element={<Viewpage />} />
        </Routes>
     
    </>
  )
}

export default App
