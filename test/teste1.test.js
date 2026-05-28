import Teste1 from '../src/teste1.js';
import assert from 'node:assert';

describe('Classe de pagamento', () => {

    it('Validação ultimo pagamento', function () {

        // arrange
        const teste1 = new Teste1();

        // act
        teste1.realizarPagamento('0000-1111-2222-3333', 'Pavar', 185.93);
        teste1.realizarPagamento('0987-7656-3475', 'Samar', 156.87);
        const resultado = teste1.ultimoPagamento();


        // console
        console.log(resultado);

    
        // assert
        assert.equal(resultado.codigoBarras, '0987-7656-3475');
        assert.equal(resultado.empresa, 'Samar');
        assert.equal(resultado.valor, 156.87);
        assert.equal(resultado.categoria, resultado.valor > 100.00 ? 'cara' : 'padrão');

    });

});