import { formatarPreco } from "../modules/orcamento.js";
import { DESCRICOES } from "./planoCard.js";

export function renderPlanoDestaque(melhor) {
	return `
		<section>
			<h4 class="melhor-titulo">
				O <span class="destaque">MELHOR</span> plano para você!
			</h4>
			<article class="plano plano-destaque">
				<h3><span class="icon" aria-hidden="true">health_and_safety</span> Operadora de Saúde ${melhor.operadora}</h3>
				<p class="subtitulo">Plano ${melhor.nome}</p>
				<p class="descricao">${DESCRICOES[melhor.tipo]}</p>
				<p class="preco">${formatarPreco(melhor.preco)} <small>/mês</small></p>
			</article>
		</section>
	`;
}
