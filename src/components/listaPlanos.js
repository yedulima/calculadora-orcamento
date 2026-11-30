import { renderPlanoCard } from "./planoCard.js";

export const OPERADORAS = ["A", "B"];

const ORDEM = ["basico", "standard", "premium"];

export function renderListaPlanos(resultado, operadora) {
	return ORDEM.map((tipo) => resultado.planos.find((plano) => plano.operadora === operadora && plano.tipo === tipo))
		.map((plano) => renderPlanoCard(plano, resultado.melhor))
		.join("");
}
