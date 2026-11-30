import { renderImcInfo } from "../components/imcInfo.js";
import { renderPlanoDestaque } from "../components/planoDestaque.js";
import { renderOutrosPlanos } from "../components/outrosPlanos.js";
import { OPERADORAS, renderListaPlanos } from "../components/listaPlanos.js";
import { renderResultadoVazio } from "../components/resultadoVazio.js";

function lerResultado() {
	try {
		return JSON.parse(localStorage.getItem("resultado"));
	} catch {
		return null;
	}
}

export default {
	render() {
		const resultado = lerResultado();

		if (!resultado) return renderResultadoVazio();

		return `
			<section class="pagina">
				${renderImcInfo(resultado.imc, resultado.classificacao)}
				${renderPlanoDestaque(resultado.melhor)}

				<hr>

				${renderOutrosPlanos(resultado)}

				<div class="resultado-acoes">
					<button id="btn-voltar" class="btn btn-outline" type="button">
						<span class="icon" aria-hidden="true">refresh</span>
						Calcular novamente
					</button>
				</div>
			</section>
		`;
	},

	mount() {
		const resultado = lerResultado();
		if (!resultado) return;

		const abas = document.querySelectorAll(".aba");
		const lista = document.getElementById("lista-planos");

		abas.forEach((aba, indice) => {
			aba.addEventListener("click", () => {
				abas.forEach((outra) => outra.classList.toggle("ativa", outra === aba));
				lista.innerHTML = renderListaPlanos(resultado, OPERADORAS[indice]);
			});
		});

		document.getElementById("btn-voltar").addEventListener("click", () => {
			window.location.hash = "#/calcular";
		});
	},
};
