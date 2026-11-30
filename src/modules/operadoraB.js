import { classificarIMC } from "./imc.js";

const FATOR_COMORBIDADE = {
	abaixo: 10,
	normal: 1,
	sobrepeso: 6,
	obesidade: 10,
	obesidadeGrave: 20,
	obesidadeMuitoGrave: 30,
};

export function fatorComorbidade(imc) {
	return FATOR_COMORBIDADE[classificarIMC(imc)];
}

export function calcularPlanosB(imc) {
	const fator = fatorComorbidade(imc);

	return {
		basico: 100 + fator * 10 * (imc / 10),
		standard: (150 + fator * 15) * (imc / 10),
		premium: (200 + imc * 10 + fator * 20) * (imc / 10),
	};
}
