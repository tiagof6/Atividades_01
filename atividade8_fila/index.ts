import promptSync from "prompt-sync";

const prompt = promptSync({ sigint: true });

interface Cliente {
  nome: string;
  idade: number;
  gestante: boolean;
}

const filaNormal: Cliente[] = [];
const filaPreferencial: Cliente[] = [];
let proximoAtendimentoPreferencial = false;

const cadastrarCliente = () => {
  console.log("\n--- Cadastrar Cliente ---");
  const nome = prompt("Nome: ").trim();
  
  if (!nome) {
    console.log("Nome inválido!");
    return;
  }
  
  const idadeInput = prompt("Idade: ").trim();
  const idade = parseInt(idadeInput, 10);
  
  if (isNaN(idade) || idade <= 0) {
    console.log("Idade inválida!");
    return;
  }
  
  const gestanteInput = prompt("Gestante? (s/n): ").trim().toLowerCase();
  const gestante = gestanteInput === "s" || gestanteInput === "sim";

  const cliente: Cliente = { nome, idade, gestante };

  if (idade > 60 || gestante) {
    filaPreferencial.push(cliente);
    console.log(`Cliente "${nome}" inserido na fila PREFERENCIAL.`);
  } else {
    filaNormal.push(cliente);
    console.log(`Cliente "${nome}" inserido na fila NORMAL.`);
  }
};

const atenderCliente = () => {
  console.log("\n--- Atender Cliente ---");
  
  if (filaNormal.length === 0 && filaPreferencial.length === 0) {
    console.log("Não há clientes nas filas!");
    return;
  }

  let clienteAtendido: Cliente;

  if (filaNormal.length === 0) {
    clienteAtendido = filaPreferencial.shift()!;
    proximoAtendimentoPreferencial = false;
  } else if (filaPreferencial.length === 0) {
    clienteAtendido = filaNormal.shift()!;
    proximoAtendimentoPreferencial = true;
  } else {
    if (proximoAtendimentoPreferencial) {
      clienteAtendido = filaPreferencial.shift()!;
      proximoAtendimentoPreferencial = false;
    } else {
      clienteAtendido = filaNormal.shift()!;
      proximoAtendimentoPreferencial = true;
    }
  }

  console.log(`Atendendo cliente: ${clienteAtendido.nome} (${clienteAtendido.idade} anos${clienteAtendido.gestante ? ", Gestante" : ""})`);
};

const listarFilas = () => {
  console.log("\n--- Fila Normal ---");
  if (filaNormal.length === 0) {
    console.log("Fila vazia.");
  } else {
    filaNormal.forEach((c, idx) => {
      console.log(`${idx + 1} - ${c.nome} (${c.idade} anos)`);
    });
  }

  console.log("\n--- Fila Preferencial ---");
  if (filaPreferencial.length === 0) {
    console.log("Fila vazia.");
  } else {
    filaPreferencial.forEach((c, idx) => {
      console.log(`${idx + 1} - ${c.nome} (${c.idade} anos${c.gestante ? ", Gestante" : ""})`);
    });
  }
};

const main = () => {
  let opcao = "";
  
  do {
    console.log("\n=========================");
    console.log("1 - Cadastrar cliente");
    console.log("2 - Atender cliente");
    console.log("3 - Listar filas");
    console.log("0 - Sair");
    console.log("=========================");
    
    opcao = prompt("Escolha uma opção: ").trim();
    
    switch (opcao) {
      case "1":
        cadastrarCliente();
        break;
      case "2":
        atenderCliente();
        break;
      case "3":
        listarFilas();
        break;
      case "0":
        console.log("\nEncerrando o sistema de atendimento...");
        break;
      default:
        console.log("\nOpção inválida!");
    }
  } while (opcao !== "0");
};

main();
