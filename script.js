const vagas = [
    { numero: 1, status: "livre" },
    { numero: 2, status: "ocupada" },
    { numero: 3, status: "livre" },
    { numero: 4, status: "ocupada" },
    { numero: 5, status: "livre" },
    { numero: 6, status: "livre" },
    { numero: 7, status: "ocupada" },
    { numero: 8, status: "livre" }
];

function carregarVagas() {
    const estacionamento = document.getElementById("estacionamento");

    estacionamento.innerHTML = "";

    vagas.forEach((vaga) => {
        const card = document.createElement("div");

        card.classList.add("vaga", vaga.status);

        card.addEventListener("click", () => {
    alterarStatusVaga(vaga.numero);
});

        card.innerHTML = `
            <span>Vaga ${String(vaga.numero).padStart(2, "0")}</span>
            <p>${vaga.status === "livre" ? "Livre" : "Ocupada"}</p>
        `;

        estacionamento.appendChild(card);
    });
}

function alterarStatusVaga(numero) {
    const vaga = vagas.find(
        (vaga) => vaga.numero === numero
    );

    if (vaga.status === "livre") {
        vaga.status = "ocupada";
    } else {
        vaga.status = "livre";
    }

    carregarVagas();
    atualizarResumo();
}

function atualizarResumo() {
    const total = vagas.length;

    const livres = vagas.filter(
        (vaga) => vaga.status === "livre"
    ).length;

    const ocupadas = vagas.filter(
        (vaga) => vaga.status === "ocupada"
    ).length;

    document.getElementById("total-vagas").textContent = total;
    document.getElementById("vagas-livres").textContent = livres;
    document.getElementById("vagas-ocupadas").textContent = ocupadas;

    const taxa = (ocupadas / total) * 100;

document.getElementById("taxa-ocupacao").textContent =
    `${taxa.toFixed(1).replace(".", ",")}%`

document.getElementById("barra-ocupacao").style.width =
    `${taxa}%`;
}

function atualizarRelogio() {
    const agora = new Date();

    const horas = String(agora.getHours()).padStart(2, "0");
    const minutos = String(agora.getMinutes()).padStart(2, "0");
    const segundos = String(agora.getSeconds()).padStart(2, "0");

    document.getElementById("relogio").textContent =
        `Horário: ${horas}:${minutos}:${segundos}`;
}

carregarVagas();
atualizarResumo();
atualizarRelogio();

setInterval(atualizarRelogio, 1000);