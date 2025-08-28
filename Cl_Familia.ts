export default class Cl_Familia {
    private _cantNiño: number;
    private _cantAdulto: number;

    constructor(cN: number, cA: number) {
        this._cantNiño = cN;
        this._cantAdulto =cA;
    }

    set cantNiño (cN: number) {
        this._cantNiño = cN;
    }

    get cantNiño(): number {
        return this._cantNiño;
    }

    set cantAdulto (cA: number) {
        this._cantAdulto = cA;
    }

    get cantAdulto(): number {
        return this._cantAdulto;
    }

    entradaNiño(): number {
        return this._cantNiño * 5;
    }

    entradaAdulto(): number {
        return this._cantAdulto * 10;
    }

    totalPorFamilia(): number {
        return this.entradaAdulto() + this.entradaNiño();
    }

}