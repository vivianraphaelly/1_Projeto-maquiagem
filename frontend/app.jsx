import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Produtos } from './Produtos';
import { Login } from './Login';
import './style_produtos.css';

function App() {
  return (
    <Router>
      <nav>
        <ul className="nav-links">
          <li><Link to="/" style={{textDecoration: 'none', color: 'inherit'}}>Produtos</Link></li>
          <li><Link to="/login" style={{textDecoration: 'none', color: 'inherit'}}>Cadastrar</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Produtos />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;