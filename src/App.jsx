import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Contact from "./Components/Contact";
import Home from "./Components/Home";
import About from "./Components/About";

function App () {
  return(
    <BrowserRouter> 
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App