import { getContacts } from "../services/contactService";
import { supabase } from "../services/supabase";

jest.mock('../services/supabase', () => ({
    supabase: {
        from: jest.fn()
    }
}));

describe('lista contatos', () => {
    test('deve listar os contatos', async () => {
        const fakeContacts = [
            {nome: 'Maria', email:'maria@email.com', telefone: '11999999999'},
            {nome: 'João', email:'joao@email.com', telefone: '22999999999'}
        ];

        const mockSelect = jest.fn().mockResolvedValue({
            data: fakeContacts,
            error: null
        });
        supabase.from.mockReturnValue({ select: mockSelect});

        const result = await getContacts();

        expect(supabase.from).toHaveBeenCalledWith('contatos');
        expect(mockSelect).toHaveBeenCalledWith('*');
        expect(result).toHaveBeenCalledWith(fakeContacts);
    });

})