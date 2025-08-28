export default class Cl_Teatro {
    constructor() {
        this.acMontoTotal = 0.0;
    }
    procesarFamilia(f) {
        this.acMontoTotal += f.totalPorFamilia();
    }
    montoTotal() {
        return this.acMontoTotal;
    }
}
