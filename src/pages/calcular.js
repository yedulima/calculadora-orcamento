import { calcularOrcamento } from "../modules/orcamento.js";

export default {
	render() {
		return `
			<section class="pagina">
				<form id="form-calcular" class="widget">
					<h3>Insira seus dados</h3>

					<div class="campo">
						<label for="idade">Idade</label>
						<div class="campo-entrada">
							<input type="number" id="idade" name="idade" min="1" step="1" placeholder="Ex.: 19" required>
							<span class="unidade">anos</span>
						</div>
					</div>

					<div class="campo">
						<label for="peso">Peso</label>
						<div class="campo-entrada">
							<input type="number" id="peso" name="peso" min="1" step="0.1" placeholder="Ex.: 75.7" required>
							<span class="unidade">kg</span>
						</div>
					</div>

					<div class="campo">
						<label for="altura">Altura</label>
						<div class="campo-entrada">
							<input type="number" id="altura" name="altura" min="0.1" step="0.01" placeholder="Ex.: 1.73" required>
							<span class="unidade">m</span>
						</div>
					</div>

					<button id="btn-calcular-resultado" class="btn btn-primary" type="submit" disabled>
						Continuar
						<span class="icon" aria-hidden="true">arrow_forward</span>
					</button>
				</form>
			</section>
		`;
	},

	mount() {
		const form = document.getElementById("form-calcular");
		const btnCalcular = document.getElementById("btn-calcular-resultado");

		form.addEventListener("input", () => {
			btnCalcular.disabled = !form.checkValidity();
		});

		form.addEventListener("submit", (event) => {
			event.preventDefault();

			const resultado = calcularOrcamento(form.idade.value, form.peso.value, form.altura.value);

			if (!resultado) return;

			localStorage.setItem("resultado", JSON.stringify(resultado));
			window.location.hash = "#/resultado";
		});
	},
};
