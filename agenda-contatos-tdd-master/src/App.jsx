import { BrowserRouter as Router } from 'react-router-dom';
import './App.css';

const Home = () => <h2>Bem-vindo ao Gerenciador de Contatos</h2>;

const App = () => {
  return (
    <Router>
        <AppRoutes />
        </Router>
    );
};

export default App;



