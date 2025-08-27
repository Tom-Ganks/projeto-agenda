import { BrowserRouter as Router, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import { addContact } from './services/contactService';
import EditContact from './components/EditContact';
import './App.css';

const Home = () => <h2>Bem-vindo ao Gerenciador de Contatos</h2>;

const AppRoutes = () => {
    const navigate = useNavigate();

    const handleAddContact = async (contact) => {
        try {
            await addContact(contact);
            alert('Contato cadastrado com sucesso!');
            navigate('/contatos');
        } catch (error) {
            console.error('Erro ao cadastrar contato:', error);
            alert('Erro ao cadastrar contato.');
        }
    };

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contatos" element={<ContactList />} />
            <Route path="/novo" element={<ContactForm onSubmit={handleAddContact} />} />
            <Route path="/editar/:id" element={<EditContact />} />
        </Routes>
    );
};

function App() {
    return (
        <Router>
            <div className="App">
                <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                    <div className="container">
                        <NavLink to="/" className="navbar-brand">
                            <i className="bi bi-book me-2"></i>
                            Gerenciador de Contatos
                        </NavLink>
                        <button 
                            className="navbar-toggler" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#navbarNav"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item">
                                    <NavLink to="/" className="nav-link">
                                        <i className="bi bi-house me-1"></i>
                                        Início
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink to="/contatos" className="nav-link">
                                        <i className="bi bi-list-ul me-1"></i>
                                        Contatos
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink to="/novo" className="nav-link">
                                        <i className="bi bi-plus-circle me-1"></i>
                                        Novo Contato
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>

                <main className="container mt-4">
                    <AppRoutes />
                </main>
            </div>
        </Router>
    );
}

export default App;