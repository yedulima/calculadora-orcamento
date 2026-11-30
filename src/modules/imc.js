// IMC = peso / altura²
export function calcularIMC(peso, altura) {
	return peso / (altura * altura);
}

export function classificarIMC(imc) {
	if (imc < 18.5) return "abaixo";
	if (imc < 25) return "normal";
	if (imc < 30) return "sobrepeso";
	if (imc < 35) return "obesidade";
	if (imc < 40) return "obesidadeGrave";
	return "obesidadeMuitoGrave";
}
