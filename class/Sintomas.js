class Sintomas {
    constructor(dorDeCabeca, febre, colica) {
        this.dorDeCabeca = dorDeCabeca;
        this.febre = febre;
        this.colica = colica;
    }

    sugerirMedicamento() {
        const medicamentos = [];

        if (this.dorDeCabeca) {
            medicamentos.push("Dipirona ou Paracetamol");
        }

        if (this.febre) {
            medicamentos.push("Paracetamol");
        }

        if (this.colica) {
            medicamentos.push("Buscopan");
        }

        if (medicamentos.length === 1) {
            return "Nenhum sintoma informado. Consulte um médico para diagnóstico.";
        }

        
        const medicamentosUnicos = [...new Set(medicamentos)];
        return `Medicamento(s) sugerido(s): ${medicamentosUnicos.join(", ")}`;
    }

    exibirSintomasEMedicamento() {
        console.log("Sintomas informados:");
        if (this.dorDeCabeca) console.log("- Dor de cabeça");
        if (this.febre) console.log("- Febre");
        if (this.colica) console.log("- Cólica");

        console.log(this.sugerirMedicamento());
    }
}

module.exports = Sintomas;


if (require.main === module) {
    const sintomasPaciente = new Sintomas(true, true, false);
    sintomasPaciente.exibirSintomasEMedicamento();
}
const sintomasPaciente = new Sintomas(true, true, false);

