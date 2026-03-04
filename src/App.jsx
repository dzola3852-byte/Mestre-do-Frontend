import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Body from "./componentes/Body/Body.jsx";
import Footer from "./componentes/Footer/Footer.jsx";
import Navbar from "./componentes/Navbar/Navbar.jsx";
import Projetos from './Projetos';
import Labs from "./labs.jsx";
import Artigos from './Artigos';
import Chatbot from './componentes/Chatbot/Chatbot.jsx';
import Login from './Login.jsx'; // Importe o Login
import Siginup from './Siginup.jsx'; // Importe o Signup
import Workshop from './Workshop.jsx'
import Read from './Read.jsx'

// Componente para decidir se mostra ou não os elementos globais
function Layout({ children }) {
  const location = useLocation();
  
  // Lista de caminhos onde a Navbar e o Footer NÃO devem aparecer
  const semLayoutGlobal = ['/Login', '/Siginup'];
  const esconder = semLayoutGlobal.includes(location.pathname);
  

  return (
    <>
      {!esconder && <Navbar />}
      {children}
      {!esconder && <Chatbot />}
      {!esconder && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/artigos" element={<Artigos />} />
          <Route path="/Workshop" element={<Workshop />} />
          <Route path="/Read" element={<Read />} />
          
          {/* Adicionando as rotas de Login e Cadastro que faltavam */}
          <Route path="/Login" element={<Login />} />
          <Route path="/Siginup" element={<Siginup />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;