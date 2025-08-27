import { addContact, deleteContact, getContacts, updateContact } from "../services/contactService";
import { supabase } from "../services/supabase";
// // MUDEI DE jest.mock('../services/supabase', () => ({
//     supabase: {
//         from: jest.fn() // ← This only returns a jest function
//     }
// })); PARA O ATUAL LOGO ABAIXO PARA DEIXAR MOCKS INDIVIDUAIS PARA CADA TESTE.
jest.mock('../services/supabase', () => ({
    supabase: {
        from: jest.fn(() => ({
            //MOCK DO SELECT
            select: jest.fn(() => ({
                data: [],
                error: null
            })),
            // MOCK DO INSERT
            insert: jest.fn(() => ({
                select: jest.fn(() => ({
                    data: [],
                    error: null
                }))
            })),
            // MOCK DO UPDATE
            update: jest.fn(() => ({
                eq: jest.fn(() => ({
                    error: null
                }))
            })),
            // MOCK DO DELETE
            delete: jest.fn(() => ({
                eq: jest.fn(() => ({
                    error: null
                }))
            })),
            // MOCK DO EQ
            eq: jest.fn(() => ({
                single: jest.fn(() => ({
                    data: null,
                    error: null
                }))
            }))
        }))
    }
}));

describe('Contact Services', () => {
    describe('getContacts', () => {
        test('deve listar os contatos', async () => {
            const fakeContacts = [
                { nome: 'Maria', email: 'maria@email.com', telefone: '11999999999' },
                { nome: 'João', email: 'joao@email.com', telefone: '22999999999' }
            ];

            // Mock the specific chain for this test
            const mockSelect = jest.fn().mockResolvedValue({
                data: fakeContacts,
                error: null
            });
            
            supabase.from.mockReturnValueOnce({ select: mockSelect });

            const result = await getContacts();

            expect(supabase.from).toHaveBeenCalledWith('contatos');
            expect(mockSelect).toHaveBeenCalledWith('*');
            expect(result).toEqual(fakeContacts);
        });
    });

    describe('addContact', () => {
        test('deve inserir o contato e retornar o contato salvo', async () => {
            const fakeContact = {
                nome: 'Maria',
                email: 'maria@email.com',
                telefone: '(11) 99999-9999',
            };

            const expectedContact = {
                ...fakeContact,
                telefone: '11999999999' // Unformatted
            };

            const mockSelect = jest.fn().mockResolvedValue({
                data: [expectedContact],
                error: null
            });

            const mockInsert = jest.fn().mockReturnValue({
                select: mockSelect
            });

            supabase.from.mockReturnValueOnce({ insert: mockInsert });

            const result = await addContact(fakeContact);

            expect(supabase.from).toHaveBeenCalledWith('contatos');
            expect(mockInsert).toHaveBeenCalledWith([{
                ...fakeContact,
                telefone: '11999999999'
            }]);
            expect(mockSelect).toHaveBeenCalledWith('*');
            expect(result).toEqual(expectedContact);
        });

        test('deve lançar o erro se o supabase retornar erro', async () => {
            const fakeContact = {
                nome: 'João',
                email: 'joao@email.com',
                telefone: '(11) 99999-9999',
            };

            const mockSelect = jest.fn().mockResolvedValue({
                data: null,
                error: new Error('Erro ao inserir'),
            });

            const mockInsert = jest.fn().mockReturnValue({
                select: mockSelect
            });

            supabase.from.mockReturnValueOnce({ insert: mockInsert });

            await expect(addContact(fakeContact)).rejects.toThrow('Erro ao inserir');
        });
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
            
            supabase.from.mockReturnValueOnce({ update: mockUpdate });

            await updateContact(id, contact);

            expect(supabase.from).toHaveBeenCalledWith('contatos');
            expect(mockUpdate).toHaveBeenCalledWith({
                ...contact,
                telefone: '11999999999'
            });
            expect(mockEq).toHaveBeenCalledWith('id', id);
        });

        test('deve lançar o erro se o Supabase retornar o erro', async () => {
            const id = 2;
            const contact = {
                nome: 'João Souza',
                email: 'joao@email.com',
                telefone: '(22) 99999-9999'
            };

            const fakeError = new Error('Erro ao atualizar');
            const mockEq = jest.fn().mockResolvedValue({ error: fakeError });
            const mockUpdate = jest.fn(() => ({ eq: mockEq }));
            
            supabase.from.mockReturnValueOnce({ update: mockUpdate });

            await expect(updateContact(id, contact)).rejects.toThrow('Erro ao atualizar');
        });
    });

    describe('deleteContact', () => {
        test('deve deletar o contato corretamente', async () => {
            const id = 1;

            const mockEq = jest.fn().mockResolvedValue({ error: null });
            const mockDelete = jest.fn(() => ({ eq: mockEq }));
            
            supabase.from.mockReturnValueOnce({ delete: mockDelete });

            await deleteContact(id);

            expect(supabase.from).toHaveBeenCalledWith('contatos');
            expect(mockDelete).toHaveBeenCalled();
            expect(mockEq).toHaveBeenCalledWith('id', id);
        });
    });
});