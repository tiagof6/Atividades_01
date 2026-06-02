document.addEventListener("DOMContentLoaded", () => {
  const cepInput = document.getElementById("cep");
  const btnBuscar = document.getElementById("btn-buscar");
  const alertMsg = document.getElementById("alert-msg");
  const resultArea = document.getElementById("result-area");

  // Elementos de resultado
  const resCep = document.getElementById("res-cep");
  const resLogradouro = document.getElementById("res-logradouro");
  const resBairro = document.getElementById("res-bairro");
  const resCidade = document.getElementById("res-cidade");
  const resUf = document.getElementById("res-uf");

  // Mascarar entrada de CEP enquanto digita (ex: 00000-000)
  cepInput.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 5) {
      val = val.substring(0, 5) + "-" + val.substring(5, 8);
    }
    e.target.value = val;

    // Se ficar vazio, limpa tudo automaticamente
    if (e.target.value === "") {
      clearResult();
      hideAlert();
    }
  });

  // Evento ao pressionar Enter no input
  cepInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      consultarCep();
    }
  });

  // Evento de clique no botão de busca
  btnBuscar.addEventListener("click", consultarCep);

  async function consultarCep() {
    const rawValue = cepInput.value;
    // Remover caracteres não numéricos
    const cleanCep = rawValue.replace(/\D/g, "");

    // Se vazio, limpa e retorna
    if (cleanCep === "") {
      clearResult();
      hideAlert();
      return;
    }

    // Validação: verificar se possui 8 dígitos
    if (cleanCep.length !== 8) {
      showError("Erro: O CEP deve possuir exatamente 8 dígitos.");
      clearResult();
      return;
    }

    // Estado: Carregando
    showInfo("Consultando CEP...");
    clearResult();

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      
      if (!response.ok) {
        throw new Error("Resposta da API inválida.");
      }

      const data = await response.json();

      // Verificar se o CEP não foi encontrado
      if (data.erro === true) {
        showError("Erro: CEP não encontrado na base de dados do ViaCEP.");
        return;
      }

      // Sucesso
      hideAlert();
      resCep.textContent = data.cep;
      resLogradouro.textContent = data.logradouro || "Não informado";
      resBairro.textContent = data.bairro || "Não informado";
      resCidade.textContent = data.localidade;
      resUf.textContent = data.uf;
      resultArea.classList.add("active");

    } catch (error) {
      showError("Erro ao consultar a API. Tente novamente mais tarde.");
      console.error(error);
    }
  }

  function clearResult() {
    resultArea.classList.remove("active");
    resCep.textContent = "-";
    resLogradouro.textContent = "-";
    resBairro.textContent = "-";
    resCidade.textContent = "-";
    resUf.textContent = "-";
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
