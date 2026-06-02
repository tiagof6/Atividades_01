document.addEventListener("DOMContentLoaded", () => {
  const nrosInput = document.getElementById("nros");
  const alertMsg = document.getElementById("alert-msg");
  const gamesList = document.getElementById("games-list");

  // Carregar jogos cadastrados ao iniciar
  loadSenas();

  // Pressionar Enter para cadastrar
  nrosInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      createSena();
    }
  });

  async function createSena() {
    const rawInput = nrosInput.value;
    
    // Normalizar espaços: substituir múltiplos espaços por um único e fazer trim
    const normalizedInput = rawInput.trim().replace(/\s+/g, " ");

    if (normalizedInput === "") {
      showError("Entre com 6 dezenas separadas por espaços.");
      return;
    }

    // Dividir os números
    const tokens = normalizedInput.split(" ");
    
    // Validar se são exatamente 6 dezenas
    if (tokens.length !== 6) {
      showError("Erro: Você deve informar exatamente 6 números.");
      return;
    }

    // Converter para inteiros e validar valores (deve ser entre 1 e 60)
    const numbers = [];
    for (const token of tokens) {
      const num = parseInt(token, 10);
      if (isNaN(num)) {
        showError(`Erro: "${token}" não é um número válido.`);
        return;
      }
      if (num < 1 || num > 60) {
        showError(`Erro: O número ${num} está fora do intervalo permitido (1 a 60).`);
        return;
      }
      numbers.push(num);
    }

    // Validar duplicatas
    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== 6) {
      showError("Erro: O jogo não pode possuir dezenas duplicadas.");
      return;
    }

    // Ordenar as dezenas para exibição bonita (opcional, mas extremamente premium!)
    numbers.sort((a, b) => a - b);
    const nrosString = numbers.map(n => String(n).padStart(2, "0")).join(" ");

    showInfo("Cadastrando jogo...");

    try {
      const response = await fetch("/senas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nros: nrosString }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro ao cadastrar jogo.");
      }

      showSuccess("Jogo cadastrado com sucesso.");
      nrosInput.value = "";
      loadSenas();

    } catch (error) {
      showError(error.message);
    }
  }

  async function loadSenas() {
    try {
      const response = await fetch("/senas");
      if (!response.ok) {
        throw new Error("Erro ao carregar jogos cadastrados.");
      }

      const games = await response.json();
      renderGames(games);

    } catch (error) {
      showError("Erro ao carregar lista de jogos.");
      console.error(error);
    }
  }

  function renderGames(games) {
    gamesList.innerHTML = "";

    if (games.length === 0) {
      gamesList.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 2rem; border: 1px dashed var(--border); border-radius: var(--radius-sm);">
          Nenhum jogo cadastrado ainda.
        </div>
      `;
      return;
    }

    games.forEach((game) => {
      const gameRow = document.createElement("div");
      gameRow.className = "game-row";

      // Meta info (número do cadastro)
      const meta = document.createElement("div");
      meta.className = "game-meta";
      meta.textContent = `Jogo #${game.id_sena}`;

      // Container de bolas
      const ballsContainer = document.createElement("div");
      ballsContainer.className = "sena-balls-container";

      // Dividir números salvos e criar as bolas
      const numbers = game.nros.split(" ");
      numbers.forEach((num) => {
        const ball = document.createElement("div");
        ball.className = "sena-ball";
        ball.textContent = num;
        ballsContainer.appendChild(ball);
      });

      gameRow.appendChild(meta);
      gameRow.appendChild(ballsContainer);
      gamesList.appendChild(gameRow);
    });
  }

  function showError(msg) {
    alertMsg.className = "alert alert-error active";
    alertMsg.textContent = msg;
  }

  function showSuccess(msg) {
    alertMsg.className = "alert alert-success active";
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
