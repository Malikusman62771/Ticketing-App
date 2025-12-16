

import { Route, Routes } from 'react-router-dom'
import './App.css'
import Customer from './components/Customer/customer'
import Dashboard from './components/Dashboard/dashboard'
import Login from './components/Login/Login'
import Tickets from './components/Tickets/Tickets'
import Recipt from './components/Recipt/recipt'
import Trips from './components/Trips/Trips'


function App() {


  return (
    <>
    
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/dash' element={<Dashboard/>}/>
      <Route path='/tickets' element={<Tickets/>}/>
      <Route path='/customer' element={<Customer/>}/>      
      <Route path='/recipt' element={<Recipt/>}/>
      <Route path='/trips' element={<Trips/>}/>
     </Routes>
    
     
    </>
  )
}

export default App
