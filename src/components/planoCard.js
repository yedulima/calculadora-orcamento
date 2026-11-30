import { formatarPreco } from "../modules/orcamento.js";

export const ICONES = {
	basico: "shield",
	standard: "verified_user",
	premium: "diamond",
};

export const DESCRICOES = {
	basico: "Cobertura essencial para consultas e exames de rotina, com o menor custo mensal.",
	standard: "Cobertura intermediária, com consultas, exames e internação em enfermaria.",
	premium: "Cobertura completa, com internação em apartamento e a maior rede de atendimento.",
};

export function renderPlanoCard(plano, melhor) {
	const ehMelhor = plano.operadora === melhor.operadora && plano.tipo === melhor.tipo;

	return `
		<article class="plano ${ehMelhor ? "eh-melhor" : ""}">
			${ehMelhor ? `<span class="selo-melhor"><span class="icon preenchido" aria-hidden="true">star</span> Melhor opção</span>` : ""}
			<h4><span class="icon" aria-hidden="true">${ICONES[plano.tipo]}</span> ${plano.nome}</h4>
			<p class="descricao">${DESCRICOES[plano.tipo]}</p>
			<p class="preco">${formatarPreco(plano.preco)} <small>/mês</small></p>
		</article>
	`;
}
