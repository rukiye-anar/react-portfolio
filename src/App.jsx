import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import HomePage from './HomePage.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import { Routes, Route } from 'react-router-dom';
function App(){
  return(
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </div>
  )
}
export default App;