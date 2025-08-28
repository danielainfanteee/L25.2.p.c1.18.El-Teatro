import Cl_Familia from "./Cl_Familia";

export default class Cl_Teatro {
    private acMontoTotal: number = 0.0;

    procesarFamilia(f: Cl_Familia): void {

        this.acMontoTotal += f.totalPorFamilia();
    }

    montoTotal(): number {
        return this.acMontoTotal;
    }
}