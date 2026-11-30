import { calcularIMC, classificarIMC } from "./imc.js";
import { calcularPlanosA } from "./operadoraA.js";
import { calcularPlanosB } from "./operadoraB.js";

const NOMES = { basico: "Básico", standard: "Standard", premium: "Premium" };

// Recebe os valores do input (string, vazio ou null), faz o parse e valida.
// Retorna { idade, peso, altura } como números, ou null se algum for vazio/inválido.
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

	// Lista única com os 6 planos, ordenada do mais barato para o mais caro.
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
