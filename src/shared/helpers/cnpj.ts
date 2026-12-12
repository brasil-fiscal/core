/**
 * CNPJ numerico ou alfanumerico (IN RFB 2.229/2024): 12 posicoes [0-9A-Z] e
 * 2 DVs numericos. Cada caractere vale seu codigo ASCII - 48 ('0'..'9' = 0..9,
 * 'A' = 17 ... 'Z' = 42); pesos e modulo 11 sao os mesmos do CNPJ numerico.
 */
const FORMATO = /^[0-9A-Z]{12}[0-9]{2}$/;
const PESOS = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

function digito(base: string): number {
  const pesos = PESOS.slice(PESOS.length - base.length);
  let soma = 0;
  for (let i = 0; i < base.length; i++) {
    soma += (base.charCodeAt(i) - 48) * pesos[i];
  }
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

/** Os dois DVs de uma base de 12 posicoes [0-9A-Z]: '12ABC34501DE' -> '35'. */
export function calcCnpjDv(base: string): string {
  const d1 = digito(base);
  const d2 = digito(base + d1);
  return `${d1}${d2}`;
}

/**
 * Valida um CNPJ numerico ou alfanumerico (14 posicoes, sem formatacao, letras
 * maiusculas).
 */
export function isValidCnpj(cnpj: string): boolean {
  if (!FORMATO.test(cnpj)) return false;
  if (/^(\d)\1{13}$/.test(cnpj)) return false;
  return cnpj.slice(12) === calcCnpjDv(cnpj.slice(0, 12));
}

/**
 * Formata um CNPJ: 11222333000181 -> 11.222.333/0001-81; 12ABC34501DE35 -> 12.ABC.345/01DE-35
 */
export function formatCnpj(cnpj: string): string {
  return cnpj.replace(
    /^([0-9A-Z]{2})([0-9A-Z]{3})([0-9A-Z]{3})([0-9A-Z]{4})(\d{2})$/,
    '$1.$2.$3/$4-$5'
  );
}

/**
 * Remove formatacao do CNPJ e poe as letras em maiuscula: 12.abc.345/01de-35 -> 12ABC34501DE35
 */
export function cleanCnpj(cnpj: string): string {
  return cnpj.replace(/[^0-9A-Za-z]/g, '').toUpperCase();
}
