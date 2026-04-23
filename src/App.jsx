import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Importing necessary components from react-router-dom for routing
import './index.css'
import Home from './pages/HomePage'
import Rovers from './pages/RoversPage';
import Apod from './pages/ApodPage';


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/apod" element={<Apod />} />

        <Route path="/rovers" element={<Rovers />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
