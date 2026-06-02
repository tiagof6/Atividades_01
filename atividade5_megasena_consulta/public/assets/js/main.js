document.addEventListener("DOMContentLoaded", () => {
  const concursoInput = document.getElementById("concurso-input");
  const btnBuscar = document.getElementById("btn-buscar");
  const alertMsg = document.getElementById("alert-msg");
  const resultsCard = document.getElementById("results-card");

  // Elementos do resultado
  const resConcurso = document.getElementById("res-concurso");
  const resDate = document.getElementById("res-date");
  const resStatus = document.getElementById("res-status");
  const ballsContainer = document.getElementById("balls-container");
  const prizeSena = document.getElementById("prize-sena");
  const prizeQuina = document.getElementById("prize-quina");
  const prizeQuadra = document.getElementById("prize-quadra");
  const prizeEstimativa = document.getElementById("prize-estimativa");

  // Carregar o último concurso ao abrir a página
  buscarConcurso("");

  // Pressionar Enter no input
  concursoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      realizarBusca();
    }
  });

  // Clicar no botão Buscar
  btnBuscar.addEventListener("click", realizarBusca);

  function realizarBusca() {
    const inputVal = concursoInput.value.trim();
    buscarConcurso(inputVal);
  }

  async function buscarConcurso(numero) {
    let url = "/api";
    
    if (numero !== "") {
      const num = Number(numero);
      if (isNaN(num) || num <= 0) {
        showError("Por favor, digite um número de concurso válido (inteiro positivo).");
        return;
      }
      url = `/api/${num}`;
    }

    showInfo("Buscando concurso...");
    resultsCard.classList.remove("active");

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro ao consultar concurso.");
      }

      const sena = await response.json();
      hideAlert();
      renderResult(sena);

    } catch (error) {
      showError(error.message);
    }
  }

  function renderResult(data) {
    resConcurso.textContent = `Concurso ${data.concurso}`;
    
    // Formatar data (data_do_sorteio vem como string YYYY-MM-DDT... ou YYYY-MM-DD)
    const dateObj = new Date(data.data_do_sorteio);
    // Ajustar fuso horário para UTC para evitar problemas de fuso no dia anterior
    const dateFormatted = dateObj.toLocaleDateString("pt-BR", { timeZone: "UTC" });
    resDate.textContent = dateFormatted;

    // Status: Acumulou ou Premiado
    const teveGanhadores = Number(data.ganhadores_6_acertos) > 0;
    if (teveGanhadores) {
      resStatus.textContent = "Premiado";
      resStatus.className = "status-badge status-premiado";
    } else {
      resStatus.textContent = "Acumulou";
      resStatus.className = "status-badge status-acumulado";
    }

    // Renderizar dezenas sorteadas
    ballsContainer.innerHTML = "";
    const bolas = [data.bola1, data.bola2, data.bola3, data.bola4, data.bola5, data.bola6];
    // Ordenar as bolas
    bolas.sort((a, b) => a - b);
    
    bolas.forEach((num) => {
      const ball = document.createElement("div");
      ball.className = "ball";
      ball.textContent = String(num).padStart(2, "0");
      ballsContainer.appendChild(ball);
    });

    // Formatar valores monetários e ganhadores
    const formatCurrency = (val) => {
      return Number(val).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    };

    prizeSena.innerHTML = `<strong>${data.ganhadores_6_acertos}</strong> ganhador(es) - <span class="prize-value">${formatCurrency(data.rateio_6_acertos)}</span>`;
    prizeQuina.innerHTML = `<strong>${data.ganhadores_5_acertos}</strong> ganhador(es) - <span class="prize-value">${formatCurrency(data.rateio_5_acertos)}</span>`;
    prizeQuadra.innerHTML = `<strong>${data.ganhadores_4_acertos}</strong> ganhador(es) - <span class="prize-value">${formatCurrency(data.rateio_4_acertos)}</span>`;
    
    prizeEstimativa.textContent = formatCurrency(data.estimativa_premio);

    resultsCard.classList.add("active");
  }

  function showError(msg) {
    alertMsg.className = "alert alert-error active";
    alertMsg.textContent = msg;
  }

  function showInfo(msg) {
    alertMsg.className = "alert alert-info active";
    alertMsg.textContent = msg;
  }

  function hideAlert() {
    alertMsg.className = "alert";
    alertMsg.textContent = "";
  }
});
