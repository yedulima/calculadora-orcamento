import { OPERADORAS, renderListaPlanos } from "./listaPlanos.js";

function renderAbasOperadora() {
	const abas = OPERADORAS.map(
		(operadora, indice) => `
				<button type="button" class="aba ${indice === 0 ? "ativa" : ""}">
					<span class="icon" aria-hidden="true">apartment</span> Operadora ${operadora}
				</button>
			`,
	).join("");

	return `<div class="abas">${abas}</div>`;
}

export function renderOutrosPlanos(resultado) {
	return `
		<section class="outros">
			<h4><span class="icon" aria-hidden="true">list_alt</span> Outros Planos</h4>
			${renderAbasOperadora()}
			<div id="lista-planos" class="lista-planos">
				${renderListaPlanos(resultado, OPERADORAS[0])}
			</div>
		</section>
	`;
}
