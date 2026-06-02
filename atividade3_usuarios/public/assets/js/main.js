document.addEventListener("DOMContentLoaded", () => {
  const formUser = document.getElementById("form-user");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const btnSalvar = document.getElementById("btn-salvar");
  const btnLimpar = document.getElementById("btn-limpar");
  const alertMsg = document.getElementById("alert-msg");
  const usersList = document.getElementById("users-list");

  // Carregar lista de usuários ao iniciar
  loadUsers();

  // Evento Salvar
  formUser.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    // Validação frontend
    if (!name || !email) {
      showError("Por favor, preencha todos os campos antes de enviar.");
      return;
    }

    showInfo("Salvando usuário...");

    try {
      const response = await fetch("/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro ao salvar usuário.");
      }

      showSuccess("Usuário cadastrado com sucesso.");
      nameInput.value = "";
      emailInput.value = "";
      loadUsers();

    } catch (error) {
      showError(error.message);
    }
  });

  // Evento Limpar
  btnLimpar.addEventListener("click", () => {
    nameInput.value = "";
    emailInput.value = "";
    hideAlert();
  });

  // Função para carregar usuários
  async function loadUsers() {
    try {
      const response = await fetch("/users");
      if (!response.ok) {
        throw new Error("Erro ao listar usuários.");
      }

      const users = await response.json();
      renderUsers(users);

    } catch (error) {
      showError("Erro ao carregar lista de usuários.");
      console.error(error);
    }
  }

  // Função para renderizar na tabela
  function renderUsers(users) {
    usersList.innerHTML = "";

    if (users.length === 0) {
      usersList.innerHTML = `
        <tr>
          <td colspan="3" style="text-align: center; color: var(--text-muted);">Nenhum usuário cadastrado.</td>
        </tr>
      `;
      return;
    }

    users.forEach((user) => {
      const tr = document.createElement("tr");

      // Nome
      const tdName = document.createElement("td");
      tdName.textContent = user.name;

      // E-mail
      const tdEmail = document.createElement("td");
      tdEmail.textContent = user.email;

      // Ações (Excluir)
      const tdActions = document.createElement("td");
      tdActions.style.textAlign = "center";

      const btnDelete = document.createElement("button");
      btnDelete.className = "btn-delete";
      btnDelete.innerHTML = "🗑️";
      btnDelete.title = "Excluir Usuário";
      btnDelete.addEventListener("click", () => deleteUser(user.id_user, user.name));

      tdActions.appendChild(btnDelete);

      tr.appendChild(tdName);
      tr.appendChild(tdEmail);
      tr.appendChild(tdActions);

      usersList.appendChild(tr);
    });
  }

  // Função para excluir usuário
  async function deleteUser(id, name) {
    if (!confirm(`Deseja realmente excluir o usuário "${name}"?`)) {
      return;
    }

    showInfo("Excluindo usuário...");

    try {
      const response = await fetch(`/users/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro ao excluir usuário.");
      }

      showSuccess("Usuário removido com sucesso.");
      loadUsers();

    } catch (error) {
      showError(error.message);
    }
  }

  // Funções utilitárias de mensagem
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
