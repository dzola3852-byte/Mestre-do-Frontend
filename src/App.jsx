import Body from "./componentes/Body/Body.jsx";
import Footer from "./componentes/Footer/Footer.jsx";
import Navbar  from "./componentes/Navbar/Navbar.jsx";
import { BrowserRouter as Router, Routes, Route } from 'react-router';


import Projetos from './Projetos';
import Labs from "./labs.jsx";
import Artigos from './Artigos';



function App() {
  

  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Projetos" element={<Projetos />} />
        <Route path="/Labs" element={<Labs />} />
        <Route path="/Artigos" element={<Artigos />} />
      </Routes>
    </Router>
    
    <Body/>
    <Footer/>
    


    </>
  );
}

export default App
