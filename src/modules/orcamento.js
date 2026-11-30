import { calcularIMC, classificarIMC } from "./imc.js";
import { calcularPlanosA } from "./operadoraA.js";
import { calcularPlanosB } from "./operadoraB.js";

const NOMES = { basico: "Básico", standard: "Standard", premium: "Premium" };

export function validarDados(idade, peso, altura) {
	const dados = {
		idade: parseFloat(idade),
		peso: parseFloat(peso),
		altura: parseFloat(altura),
	};

	const valido = Object.values(dados).every((valor) => !Number.isNaN(valor) && valor > 0);

	return valido ? dados : null;
}

export function calcularOrcamento(idade, peso, altura) {
	const dados = validarDados(idade, peso, altura);

	if (!dados) return null;

	const imc = calcularIMC(dados.peso, dados.altura);
	const planosA = calcularPlanosA(dados.idade, imc);
	const planosB = calcularPlanosB(imc);

	const planos = [
		...Object.entries(planosA).map(([tipo, preco]) => ({ operadora: "A", tipo, nome: NOMES[tipo], preco })),
		...Object.entries(planosB).map(([tipo, preco]) => ({ operadora: "B", tipo, nome: NOMES[tipo], preco })),
	].sort((a, b) => a.preco - b.preco);

	return {
		imc,
		classificacao: classificarIMC(imc),
		planos,
		melhor: planos[0],
		outros: planos.slice(1),
	};
}

export function formatarPreco(valor) {
	return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
