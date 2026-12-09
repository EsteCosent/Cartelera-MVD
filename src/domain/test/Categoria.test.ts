import { describe, expect, it } from 'vitest';
import { Categoria } from '../Categoria';

describe('Categoria', () => {
  it('debería guardar el nombre sin espacios sobrantes', () => {
    expect(new Categoria('  Teatro ').nombre).toBe('Teatro');
  });

  it('debería lanzar error cuando el nombre está vacío', () => {
    expect(() => new Categoria('   ')).toThrow('La categoría necesita un nombre');
  });

  it('debería comparar categorías por nombre', () => {
    expect(new Categoria('Cine').esIgual(new Categoria('Cine'))).toBe(true);
    expect(new Categoria('Cine').esIgual(new Categoria('Teatro'))).toBe(false);
  });
});
