import { describe, it } from 'node:test';
import assert from 'node:assert';
import { isValidCnpj, formatCnpj, cleanCnpj, calcCnpjDv } from '@core/shared/helpers/cnpj';

describe('CNPJ', () => {
  describe('isValidCnpj', () => {
    it('deve validar CNPJ correto', () => {
      assert.strictEqual(isValidCnpj('11222333000181'), true);
    });

    it('deve rejeitar CNPJ com todos digitos iguais', () => {
      assert.strictEqual(isValidCnpj('11111111111111'), false);
      assert.strictEqual(isValidCnpj('00000000000000'), false);
    });

    it('deve rejeitar CNPJ com tamanho errado', () => {
      assert.strictEqual(isValidCnpj('1122233300018'), false);
      assert.strictEqual(isValidCnpj('112223330001811'), false);
    });

    it('deve rejeitar CNPJ com digito verificador invalido', () => {
      assert.strictEqual(isValidCnpj('11222333000182'), false);
    });

    it('aceita CNPJ alfanumerico (exemplo oficial da Receita: 12.ABC.345/01DE-35)', () => {
      assert.strictEqual(isValidCnpj('12ABC34501DE35'), true);
    });

    it('rejeita CNPJ alfanumerico com DV errado', () => {
      assert.strictEqual(isValidCnpj('12ABC34501DE36'), false);
    });

    it('rejeita letra no DV, minuscula e caractere fora de [0-9A-Z]', () => {
      assert.strictEqual(isValidCnpj('12ABC34501DE3A'), false);
      assert.strictEqual(isValidCnpj('12abc34501de35'), false);
      assert.strictEqual(isValidCnpj('12ABC345-1DE35'), false);
    });
  });

  describe('calcCnpjDv', () => {
    it('calcula os dois DVs a partir da base de 12 posicoes', () => {
      assert.strictEqual(calcCnpjDv('112223330001'), '81');
      assert.strictEqual(calcCnpjDv('12ABC34501DE'), '35');
    });
  });

  describe('formatCnpj', () => {
    it('deve formatar CNPJ corretamente', () => {
      assert.strictEqual(formatCnpj('11222333000181'), '11.222.333/0001-81');
    });

    it('formata CNPJ alfanumerico', () => {
      assert.strictEqual(formatCnpj('12ABC34501DE35'), '12.ABC.345/01DE-35');
    });
  });

  describe('cleanCnpj', () => {
    it('deve remover formatacao do CNPJ', () => {
      assert.strictEqual(cleanCnpj('11.222.333/0001-81'), '11222333000181');
    });

    it('mantem as letras do CNPJ alfanumerico, em maiuscula', () => {
      assert.strictEqual(cleanCnpj('12.abc.345/01de-35'), '12ABC34501DE35');
    });
  });
});
