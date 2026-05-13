import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import View from './compnents/View'
import 'bootstrap/dist/css/bootstrap.min.css';
import Add from './compnents/Add'
import Topbar from './compnents/Topbar'
import { Route, Router, Routes } from 'react-router-dom'
import Edit from './compnents/Edit'
// import Topbar from './compnents/Topbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <View/> */}
     {/* <Add/> */}
     <Topbar/>
     <Routes>
      <Route path='/' element={<View/>}/>
      <Route path='/adddata' element={<Add/>}/>
      <Route path='/editdata/:id' element={<Edit/>}/>

     </Routes>
    </>
  )
}

export default App
