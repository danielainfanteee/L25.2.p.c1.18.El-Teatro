export default class Cl_Familia {
    constructor(cN, cA) {
        this._cantNiño = cN;
        this._cantAdulto = cA;
    }
    set cantNiño(cN) {
        this._cantNiño = cN;
    }
    get cantNiño() {
        return this._cantNiño;
    }
    set cantAdulto(cA) {
        this._cantAdulto = cA;
    }
    get cantAdulto() {
        return this._cantAdulto;
    }
    entradaNiño() {
        return this._cantNiño * 5;
    }
    entradaAdulto() {
        return this._cantAdulto * 10;
    }
    totalPorFamilia() {
        return this.entradaAdulto() + this.entradaNiño();
    }
}
