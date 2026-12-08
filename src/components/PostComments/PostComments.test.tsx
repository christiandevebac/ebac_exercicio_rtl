import { fireEvent, render, screen } from '@testing-library/react';
import PostComment from '.';

describe('Teste para o componente PostComment', () => {
    it('Deve renderizar o componente corretamente', () => {
        render(<PostComment />);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });

    it('Deve inserir dois comentários na lista', () => {
        render(<PostComment />);

        const campoComentario = screen.getByTestId('campo-comentario');
        const botaoComentar = screen.getByTestId('btn-comentar');

        // Primeiro comentário
        fireEvent.change(campoComentario, {
            target: {
                value: 'Primeiro comentário adicionado via teste'
            }
        });
        fireEvent.click(botaoComentar);

        // Segundo comentário
        fireEvent.change(campoComentario, {
            target: {
                value: 'Segundo comentário adicionado via teste'
            }
        });
        fireEvent.click(botaoComentar);

        // Verifica se existem 2 itens renderizados e se os textos estão na tela
        expect(screen.getAllByTestId('elemento-comentario')).toHaveLength(2);
        expect(screen.getByText('Primeiro comentário adicionado via teste')).toBeInTheDocument();
        expect(screen.getByText('Segundo comentário adicionado via teste')).toBeInTheDocument();
    });
});
