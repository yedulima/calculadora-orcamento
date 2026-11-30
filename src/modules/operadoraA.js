export function calcularPlanosA(idade, imc) {
	return {
		basico: 100 + idade * 10 * (imc / 10),
		standard: (150 + idade * 15) * (imc / 10),
		premium: (200 + imc * 10 + idade * 20) * (imc / 10),
	};
}
