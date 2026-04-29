import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css'
import axios from 'axios';
import Home from './Pages/Home';
function App() {
  const api:any = import.meta.env.VITE_API_BASE_URL;
  const callApiQsList = async () => {
    try {
      const url = api + 'settings/allsettings';
       await axios.get(url);
    }
    catch (error) { console.log(error); }
  }
  useEffect(() => {
    setInterval(() => callApiQsList(), 30000)
  }, []) 
  return (
    <>
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Home />} />
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
