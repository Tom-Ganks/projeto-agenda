import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import ContactList from '../components/ContactList';
import * as service from '../services/contactService';
import { MemoryRouter } from 'react-router-dom';

jest.mock('../services/contactService');

// Função auxiliar para renderizar com router
const renderWithRouter = (ui) => render(
    <MemoryRouter>{ui}</MemoryRouter>
);

// Ignorar warnings do react router
beforeAll(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => { });
});

test('exibe mensagem quando não há contatos cadastrados', async () => {
    // Simula resposta vazia do serviço
    service.getContacts.mockResolvedValue([]);

    renderWithRouter(<ContactList />);

    // Aguarda renderização assíncrona
    await waitFor(() => {
        expect(screen.getByText(/nenhum contato cadastrado/i)).toBeInTheDocument();
    });
});

test('exibe lista de contatos', async () => {
    service.getContacts.mockResolvedValue([
        { id: '1', nome: 'Ana', email: 'ana@email.com', telefone: '123456789' },
        { id: '2', nome: 'João', email: 'joao@email.com', telefone: '987654321' },
    ]);

    renderWithRouter(<ContactList />);

    await waitFor(() => {
        //  Mudei para Usar queries mais especificas para evitar duplicadas
        expect(screen.getByRole('cell', { name: 'Ana' })).toBeInTheDocument();
        expect(screen.getByRole('cell', { name: 'João' })).toBeInTheDocument();
        expect(screen.getByRole('cell', { name: 'ana@email.com' })).toBeInTheDocument();
        expect(screen.getByRole('cell', { name: 'joao@email.com' })).toBeInTheDocument();
    });
});

test('deleta um contato ao clicar em "Remover"', async () => {
    const deleteContactMock = jest.fn();
    service.getContacts.mockResolvedValue([
        { id: '1', nome: 'Ana', email: 'ana@email.com', telefone: '123' },
    ]);
    service.deleteContact = deleteContactMock;

    renderWithRouter(<ContactList />);

    await waitFor(() => {
        expect(screen.getByRole('cell', { name: 'Ana' })).toBeInTheDocument();
    });

    // Mudei o metodo de delete button para achar o botao mais especificamente.
    const deleteButtons = screen.getAllByTitle(/remover/i);
    fireEvent.click(deleteButtons[0]); // Linha clicka o 1 butao delete direto
    
    await waitFor(() => {
        expect(deleteContactMock).toHaveBeenCalledWith('1');
    });
});

//  test extra para verificar a contagem de Selo
test('exibe a contagem correta de contatos no badge', async () => {
    service.getContacts.mockResolvedValue([
        { id: '1', nome: 'Ana', email: 'ana@email.com', telefone: '123456789' },
        { id: '2', nome: 'João', email: 'joao@email.com', telefone: '987654321' },
    ]);

    renderWithRouter(<ContactList />);

    await waitFor(() => {
        expect(screen.getByText('2 contatos')).toBeInTheDocument();
    });
});