const CLASSIFICACOES = {
	abaixo: "Abaixo do peso",
	normal: "Peso normal",
	sobrepeso: "Sobrepeso",
	obesidade: "Obesidade",
	obesidadeGrave: "Obesidade grave",
	obesidadeMuitoGrave: "Obesidade muito grave",
};

export function renderImcInfo(imc, classificacao) {
	return `
		<p class="imc-info">
			<span class="icon" aria-hidden="true">monitor_heart</span>
			Seu IMC: <strong>${imc.toFixed(1).replace(".", ",")}</strong> · ${CLASSIFICACOES[classificacao]}
		</p>
	`;
}
