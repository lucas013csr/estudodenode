import './App.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import Inicial from "./paginas/inicial"
import Criarpost from "./paginas/criarpost"
import Post from "./paginas/post"

function App() {
  return (
    <div className="App">
      <Router>
        <div className='navbar'>
          <Link to="/criarpost">Criar post</Link>
          <Link to="/">Inicial</Link>
        </div>

        <Routes>
          <Route path="/" element={<Inicial />} />
          <Route path="/criarpost" element={<Criarpost />} />
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;