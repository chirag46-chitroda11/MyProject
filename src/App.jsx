import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'

// import { headercomponent } from 'component/headercomponent'
import { footercomponent } from './component/footercomponent'
import { Navbar } from './component/Navbar'
import { Route, Routes } from 'react-router-dom'


function App() {

  return (
  
      <div>
         <Navbar></Navbar>
         <Routes>
          {/* <Route path="/FormDem1"element = {<FormDemo1/>}></Route>
          {/* <Route path="/FormDem1"element = {<FormDemo1/>}></Route>
        */}
          <Route path="/FormDem1"element = {<FormDemo1/>}></Route>
         </Routes>
      </div>
 
      
  
  )
}

export default App
