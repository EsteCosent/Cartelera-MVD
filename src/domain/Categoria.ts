export class Categoria {
  private readonly _nombre: string;

  constructor(nombre: string) {
    const limpio = nombre.trim();
    if (limpio === '') {
      throw new Error('La categoría necesita un nombre');
    }
    this._nombre = limpio;
  }

  get nombre(): string {
    return this._nombre;
  }

  esIgual(otra: Categoria): boolean {
    return this._nombre === otra._nombre;
  }
}
