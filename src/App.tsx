import Home from './pages/Home'
import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Generate from './pages/Generate'


function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/generate" element={<Generate />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
