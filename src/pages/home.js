export default {
	render() {
		return `
			<header class="home pagina">
				<h1 class="home-titulo">
					<span class="antetitulo">Calculadora de</span>
					<span class="titulo">Orçamento</span>
				</h1>

				<p class="home-texto">
					Descubra o melhor plano com base no seu perfil!
				</p>

				<button id="btn-descobrir-plano" class="btn btn-primary" type="button">
					Descobrir meu plano
					<span class="icon" aria-hidden="true">arrow_forward</span>
				</button>
			</header>
		`;
	},

	mount() {
		const btnDescobrirPlano = document.getElementById("btn-descobrir-plano");

		btnDescobrirPlano.addEventListener("click", () => {
			window.location.hash = "#/calcular";
		});
	},
};
