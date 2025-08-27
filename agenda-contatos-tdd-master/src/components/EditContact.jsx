import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getContact, updateContact } from '../services/contactService';
import ContactForm from './ContactForm';

const EditContact = () => {
    const [contact, setContact] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const loadContact = async () => {
            try {
                const data = await getContact(id);
                setContact(data);
            } catch (err) {
                setError('Erro ao carregar contato');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadContact();
    }, [id]);

    const handleUpdateContact = async (formData) => {
        try {
            await updateContact(id, formData);
            alert('Contato atualizado com sucesso!');
            navigate('/contatos');
        } catch (err) {
            alert('Erro ao atualizar contato');
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="text-center my-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
                <p className="mt-2">Carregando contato...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger my-4" role="alert">
                {error}
            </div>
        );
    }

    return (
        <div>
            <h2 className="mb-4">Editar Contato</h2>
            <ContactForm contact={contact} onSubmit={handleUpdateContact} />
        </div>
    );
};

export default EditContact;