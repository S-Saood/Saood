import {Routes, Route} from 'react-router-dom'
import Portfolio from './Pages/Portfolio.jsx'
import About from './Pages/About.jsx'
import Work from './Pages/Work.jsx'
import Contact from './Pages/Contact.jsx'

import Header from "./Components/Header";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Portfolio/>}/>
        <Route path="/work" element={<Work/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      
    <Footer />
    </>  
  );
}

export default App;