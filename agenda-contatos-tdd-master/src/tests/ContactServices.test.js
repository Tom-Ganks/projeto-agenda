import { addContact, deleteContact, getContacts, updateContact } from "../services/contactService";
import { supabase } from "../services/supabase";

jest.mock('../services/supabase', () => ({
    supabase: {
        from: jest.fn()
    }
}));

describe('lista contatos', () => {
    test('deve listar os contatos', async () => {
        const fakeContacts = [
            { nome: 'Maria', email: 'maria@email.com', telefone: '11999999999' },
            { nome: 'João', email: 'joao@email.com', telefone: '22999999999' }
        ];

        const mockSelect = jest.fn().mockResolvedValue({
            data: fakeContacts,
            error: null
        });
        // Aqui estamos mockando o 'from' para retornar um objeto com a função 'select'
        supabase.from.mockReturnValue({ select: mockSelect });

        const result = await getContacts();
        // Verificando se o método 'from' foi chamado com 'contatos'

        expect(supabase.from).toHaveBeenCalledWith('contatos');
        // Verificando se o método 'Select' foi chamado com '*'

        expect(mockSelect).toHaveBeenCalledWith('*');

        // Verificando se os contatos retornados são os esperados
        expect(result).toEqual(fakeContacts);
    });

    describe('adiciona contato', () => {
        test('deve inserir o contato e retornar o contato salvo', async () => {
            const fakeContact = {
                nome: 'Maria',
                email: 'maria@email.com',
                telefone: '11999999999',
            };

            const mockSelect = jest.fn().mockResolvedValue({
            data: fakeContact,
            error: null
        });

            // Simulação do insert retornando Promise resolvida
            const mockInsert = jest.fn().mockResolvedValue({
                select: mockSelect
            });

            supabase.from.mockReturnValue({ insert: mockInsert });

            const result = await addContact(fakeContact);

            expect(supabase.from).toHaveBeenCalledWith('contatos');
            expect(mockInsert).toHaveBeenCalledWith[{...fakeContact,
                telefone: '1199999999'
            }]; 
            expect(mockSelect).toHaveBeenCalledWith('*');
            expect(result).toEqual(fakeContact);
        });

        test('deve lançar o erro se o supabase retornar erro', async () => {
            const fakeContact = {
                nome: 'João',
                email: 'joao@email.com',
                telefone: '11999999999',
            };

            const mockSelect = jest.fn().mockResolvedValue({
                data: null,
                error: new Error('Erro ao inserir'),
            });

            const mockInsert = jest.fn().mockReturnValue({
                select: mockSelect
            });

            supabase.from.mockReturnValue({ insert: mockInsert });

            await expect(addContact(fakeContact)).rejects.toThrow('Erro ao inserir');
        });

    describe('updateContact', () => {
        test('deve atualizar o contato corretamente', async () => {
            const id = 1;
            const contact = {
                nome: 'Maria Silva',
                email: 'maria@email.com',
                telefone: '(11) 99999-9999'
            };

            const mockEq = jest.fn().mockResolvedValue({ error: null });
            const mockUpdate = jest.fn(() => ({ eq: mockEq }));
            supabase.from.mockReturnValue({ update: mockUpdate});

            await updateContact(id, contact);

            expect(supabase.from).toHaveBeenCalledWith('contatos');
            expect(mockUpdate).toHaveBeenCalledWith({...contact,
                telefone: '11999999999'
            });
            expect(mockEq).toHaveBeenCalledWith('id',id);
        });  
    });
    });
    test('deve lançar o erro se o Supabase retornar o erro', async () => {
        const id = 2;
        const contact = {
            nome: 'João Souza',
            email: 'joao@email.com',
            telefone: '22999999999'
        };

        const fakeError = new Error('Erro ao atualizar');
        const mockEq = jest.fn().mockResolvedValue({ error: fakeError });
        const mockUpdate = jest.fn(() => ({ eq:mockEq}));
        supabase.from.mockReturnValue({ update: mockUpdate });

        await expect(updateContact(id, contact)).rejects.toThrow('Erro ao atualizar');
    });
});

describe('deleteContact', () => {
    test('deve deletar o contato corretamente', async () => {
        const id = 1;

        const mockEq = jest.fn().mockResolvedValue({ error: null});
        const mockDelete = jest.fn(() => ({ eq: mockEq }));
        supabase.from.mockReturnValue({ delete: mockDelete});

        await deleteContact(id);

        expect(supabase.from).toHaveBeenCalledWith('contatos');
        expect(mockDelete).toHaveBeenCalled();
        expect(mockEq).toHaveBeenCalledWith('id', id);
    });
})
