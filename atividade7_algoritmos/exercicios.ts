// Atividade 7 - Prática de Algoritmos em TypeScript
// Algoritmos e lógica de programação – Prof. Arley

console.log("=== EXECUTANDO TESTES DA ATIVIDADE 7 ===\n");

// ============================================================================
// Exercício 1 - Analisador de Notas da Turma
// ============================================================================
console.log("--- EXERCÍCIO 1: Analisador de Notas da Turma ---");

interface EstatisticasTurma {
  media: number;
  maiorNota: number;
  menorNota: number;
  quantidadeAprovados: number;
  quantidadeReprovados: number;
}

function calcularMedia(notas: number[]): number {
  let soma = 0;
  for (const nota of notas) {
    soma += nota;
  }
  return soma / notas.length;
}

function contarAprovados(notas: number[]): number {
  let aprovados = 0;
  for (const nota of notas) {
    if (nota >= 6) {
      aprovados++;
    }
  }
  return aprovados;
}

function contarReprovados(notas: number[]): number {
  let reprovados = 0;
  for (const nota of notas) {
    if (nota < 6) {
      reprovados++;
    }
  }
  return reprovados;
}

function encontrarMaiorNota(notas: number[]): number {
  let maior = notas[0];
  for (const nota of notas) {
    if (nota > maior) {
      maior = nota;
    }
  }
  return maior;
}

function encontrarMenorNota(notas: number[]): number {
  let menor = notas[0];
  for (const nota of notas) {
    if (nota < menor) {
      menor = nota;
    }
  }
  return menor;
}

function analisarTurma(notas: number[]): EstatisticasTurma {
  return {
    media: calcularMedia(notas),
    maiorNota: encontrarMaiorNota(notas),
    menorNota: encontrarMenorNota(notas),
    quantidadeAprovados: contarAprovados(notas),
    quantidadeReprovados: contarReprovados(notas)
  };
}

// Casos de teste do PDF
const notasTurma: number[] = [
  8.5, 7.0, 5.5, 9.2, 4.8, 6.0, 3.7, 10.0, 6.5, 2.9
];

const estatisticas = analisarTurma(notasTurma);
console.log("Notas da turma:");
console.log(notasTurma);
console.log("-----------------------------");
console.log(`Média da turma: ${estatisticas.media.toFixed(2)}`);
console.log(`Maior nota: ${estatisticas.maiorNota}`);
console.log(`Menor nota: ${estatisticas.menorNota}`);
console.log(`Quantidade de aprovados: ${estatisticas.quantidadeAprovados}`);
console.log(`Quantidade de reprovados: ${estatisticas.quantidadeReprovados}`);
console.log("-----------------------------");


// ============================================================================
// Exercício 2 - Biblioteca de Frases Motivacionais
// ============================================================================
console.log("\n--- EXERCÍCIO 2: Biblioteca de Frases Motivacionais ---");

function adicionarFrase(frases: string[], novaFrase: string): void {
  frases.push(novaFrase);
}

function removerFrase(frases: string[], indice: number): boolean {
  if (indice < 0 || indice >= frases.length) {
    return false;
  }
  frases.splice(indice, 1);
  return true;
}

function buscarFrases(frases: string[], palavra: string): string[] {
  const resultado: string[] = [];
  const palavraBusca = palavra.toLowerCase();
  for (const frase of frases) {
    if (frase.toLowerCase().includes(palavraBusca)) {
      resultado.push(frase);
    }
  }
  return resultado;
}

function fraseAleatoria(frases: string[]): string | null {
  if (frases.length === 0) return null;
  const indice = Math.floor(Math.random() * frases.length);
  return frases[indice];
}

function listarFrases(frases: string[]): void {
  if (frases.length === 0) {
    console.log("Nenhuma frase cadastrada");
    return;
  }
  for (let i = 0; i < frases.length; i++) {
    console.log(`${i} - ${frases[i]}`);
  }
}

// Casos de teste do PDF
const frases: string[] = [
  "A persistência realiza o impossível.",
  "O sucesso é a soma de pequenos esforços diários.",
  "Nunca é tarde para aprender algo novo.",
  "A disciplina supera a motivação.",
  "Grandes resultados exigem constância."
];

listarFrases(frases);
console.log("-----------------------------");
adicionarFrase(frases, "O conhecimento transforma realidades.");
console.log("Frase adicionada.");
listarFrases(frases);
console.log("-----------------------------");

const removeu = removerFrase(frases, 2);
if (removeu) {
  console.log("Frase removida com sucesso.");
} else {
  console.log("Índice inválido.");
}
listarFrases(frases);
console.log("-----------------------------");

const busca = buscarFrases(frases, "sucesso");
console.log("Resultado da busca:");
if (busca.length === 0) {
  console.log("Nenhuma frase encontrada.");
} else {
  for (const frase of busca) {
    console.log(frase);
  }
}
console.log("-----------------------------");

const fraseSorteada = fraseAleatoria(frases);
if (fraseSorteada !== null) {
  console.log("Frase aleatória:");
  console.log(fraseSorteada);
}
console.log("-----------------------------");


// ============================================================================
// Exercício 3 - Investigação de Mensagens Suspeitas
// ============================================================================
console.log("\n--- EXERCÍCIO 3: Sistema de Investigação de Mensagens Suspeitas ---");

type StatusMensagem = "não analisada" | "suspeita" | "segura";

interface Mensagem {
  remetente: string;
  conteudo: string;
  nivelSuspeita: number;
  status: StatusMensagem;
}

function normalizarTextoMsg(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, ""); // remove pontuação e símbolos
}

function separarPalavrasMsg(texto: string): string[] {
  const textoNormalizado = normalizarTextoMsg(texto);
  const limpo = textoNormalizado.trim();
  if (limpo.length === 0) {
    return [];
  }
  return limpo.split(/\s+/);
}

function cadastrarMensagem(mensagens: Mensagem[], remetente: string, conteudo: string): void {
  mensagens.push({
    remetente,
    conteudo,
    nivelSuspeita: 0,
    status: "não analisada"
  });
}

function contarPalavrasProibidas(conteudo: string, palavrasProibidas: string[]): number {
  const palavrasMensagem = separarPalavrasMsg(conteudo);
  let contador = 0;
  
  for (const palavra of palavrasMensagem) {
    for (const proibida of palavrasProibidas) {
      const palavraProibidaNormalizada = normalizarTextoMsg(proibida).trim();
      if (palavra === palavraProibidaNormalizada) {
        contador++;
      }
    }
  }
  return contador;
}

function classificarMensagem(mensagem: Mensagem, palavrasProibidas: string[]): void {
  const quantidade = contarPalavrasProibidas(mensagem.conteudo, palavrasProibidas);
  mensagem.nivelSuspeita = quantidade;
  
  if (quantidade >= 3) {
    mensagem.status = "suspeita";
  } else {
    mensagem.status = "segura";
  }
}

function analisarTodasMensagens(mensagens: Mensagem[], palavrasProibidas: string[]): void {
  for (const mensagem of mensagens) {
    classificarMensagem(mensagem, palavrasProibidas);
  }
}

function listarMensagensSuspeitas(mensagens: Mensagem[]): void {
  console.log("Mensagens suspeitas:");
  let encontrouSuspeita = false;
  for (const mensagem of mensagens) {
    if (mensagem.status === "suspeita") {
      console.log(`Remetente: ${mensagem.remetente}`);
      console.log(`Conteúdo: ${mensagem.conteudo}`);
      console.log(`Nível de suspeita: ${mensagem.nivelSuspeita}`);
      encontrouSuspeita = true;
    }
  }
  if (!encontrouSuspeita) {
    console.log("Nenhuma mensagem suspeita encontrada.");
  }
}

function buscarPorRemetente(mensagens: Mensagem[], remetente: string): Mensagem[] {
  const resultado: Mensagem[] = [];
  const remetenteBuscado = remetente.toLowerCase();
  for (const mensagem of mensagens) {
    if (mensagem.remetente.toLowerCase() === remetenteBuscado) {
      resultado.push(mensagem);
    }
  }
  return resultado;
}

function listarMensagens(mensagens: Mensagem[]): void {
  console.log("Todas as mensagens:");
  for (const mensagem of mensagens) {
    console.log(`Remetente: ${mensagem.remetente}`);
    console.log(`Conteúdo: ${mensagem.conteudo}`);
    console.log(`Nível de suspeita: ${mensagem.nivelSuspeita}`);
    console.log(`Status: ${mensagem.status}`);
  }
}

// Casos de teste do PDF
const palavrasProibidas: string[] = [
  "ataque", "senha", "invasao", "roubo", "fraude", "virus", "malware"
];

const mensagens: Mensagem[] = [];

cadastrarMensagem(mensagens, "Carlos", "Olá, preciso recuperar minha senha.");
cadastrarMensagem(mensagens, "Marina", "Detectamos uma tentativa de ataque com malware e possível invasão.");
cadastrarMensagem(mensagens, "Roberto", "A reunião será amanhã às 14h.");
cadastrarMensagem(mensagens, "Carlos", "Houve suspeita de fraude, roubo de senha e instalação de vírus.");

analisarTodasMensagens(mensagens, palavrasProibidas);
listarMensagens(mensagens);
console.log("-----------------------------");
listarMensagensSuspeitas(mensagens);
console.log("-----------------------------");

console.log("Busca por remetente: Carlos");
console.log("-----------------------------");
const mensagensCarlos = buscarPorRemetente(mensagens, "Carlos");
for (const mensagem of mensagensCarlos) {
  console.log(`Conteúdo: ${mensagem.conteudo}`);
  console.log(`Status: ${mensagem.status}`);
  console.log(`Nível de suspeita: ${mensagem.nivelSuspeita}`);
  console.log("-----------------------------");
}


// ============================================================================
// Exercício 4 - Sistema de Histórico de Navegação
// ============================================================================
console.log("\n--- EXERCÍCIO 4: Sistema de Histórico de Navegação ---");

interface PilhaHistorico {
  paginas: string[];
}

function inicializarHistorico(): PilhaHistorico {
  return { paginas: [] };
}

function historicoVazio(historico: PilhaHistorico): boolean {
  return historico.paginas.length === 0;
}

function visitarPagina(historico: PilhaHistorico, pagina: string): void {
  historico.paginas.push(pagina);
  console.log(`Página visitada: ${pagina}`);
}

function voltarPagina(historico: PilhaHistorico): string | null {
  if (historicoVazio(historico)) {
    console.log("Nenhuma página no histórico.");
    return null;
  }
  const paginaRemovida = historico.paginas.pop();
  console.log(`Voltando da página: ${paginaRemovida}`);
  return paginaRemovida || null;
}

function paginaAtual(historico: PilhaHistorico): string {
  if (historicoVazio(historico)) {
    return "Nenhuma página aberta";
  }
  return historico.paginas[historico.paginas.length - 1];
}

function listarHistorico(historico: PilhaHistorico): void {
  if (historicoVazio(historico)) {
    console.log("Histórico vazio.");
    return;
  }
  console.log("Histórico de navegação:");
  for (let i = historico.paginas.length - 1; i >= 0; i--) {
    console.log(historico.paginas[i]);
  }
}

// Casos de teste do PDF
const historico = inicializarHistorico();
visitarPagina(historico, "fatecjacarei.cps.sp.gov.br/");
visitarPagina(historico, "www.cps.sp.gov.br/etecs/etec-conego-jose-bento");
visitarPagina(historico, "siga.cps.sp.gov.br/fatec/defaultt.html");
visitarPagina(historico, "www.stackoverflow.com");

console.log("-----------------------------");
console.log(`Página atual: ${paginaAtual(historico)}`);
console.log("-----------------------------");
listarHistorico(historico);
console.log("-----------------------------");
voltarPagina(historico);
console.log("-----------------------------");
console.log(`Página atual após voltar: ${paginaAtual(historico)}`);
console.log("-----------------------------");
listarHistorico(historico);
console.log("-----------------------------");


// ============================================================================
// Exercício 5 - Lista de Tarefas Inteligente
// ============================================================================
console.log("\n--- EXERCÍCIO 5: Lista de Tarefas Inteligente ---");

type StatusTarefa = "pendente" | "concluída";

interface Tarefa {
  descricao: string;
  prioridade: number;
  status: StatusTarefa;
}

function adicionarTarefa(lista: Tarefa[], descricao: string, prioridade: number): void {
  lista.push({
    descricao,
    prioridade,
    status: "pendente"
  });
}

function concluirTarefa(lista: Tarefa[], indice: number): boolean {
  if (indice < 0 || indice >= lista.length) {
    return false;
  }
  lista[indice].status = "concluída";
  return true;
}

function listarTarefas(lista: Tarefa[]): void {
  if (lista.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }
  for (let i = 0; i < lista.length; i++) {
    console.log(`Índice: ${i}`);
    console.log(`Descrição: ${lista[i].descricao}`);
    console.log(`Prioridade: ${lista[i].prioridade}`);
    console.log(`Status: ${lista[i].status}`);
  }
}

function listarPendentes(lista: Tarefa[]): void {
  let encontrou = false;
  for (const tarefa of lista) {
    if (tarefa.status === "pendente") {
      console.log(`Descrição: ${tarefa.descricao}, Prioridade: ${tarefa.prioridade}`);
      encontrou = true;
    }
  }
  if (!encontrou) {
    console.log("Nenhuma tarefa pendente.");
  }
}

function buscarTarefas(lista: Tarefa[], palavra: string): Tarefa[] {
  const resultado: Tarefa[] = [];
  const palavraBuscada = palavra.toLowerCase();
  for (const tarefa of lista) {
    if (tarefa.descricao.toLowerCase().includes(palavraBuscada)) {
      resultado.push(tarefa);
    }
  }
  return resultado;
}

// Casos de teste do PDF
const tarefas: Tarefa[] = [];
adicionarTarefa(tarefas, "Estudar TypeScript", 5);
adicionarTarefa(tarefas, "Resolver exercícios de algoritmos", 4);
adicionarTarefa(tarefas, "Preparar aula de programação", 3);

listarTarefas(tarefas);
console.log("-----------------------------");
concluirTarefa(tarefas, 1);
console.log("Tarefa no índice 1 concluída.");
console.log("-----------------------------");
listarPendentes(tarefas);
console.log("-----------------------------");

const resultadoBusca = buscarTarefas(tarefas, "TypeScript");
console.log("Resultado da busca:");
console.log("-----------------------------");
for (const tarefa of resultadoBusca) {
  console.log(tarefa.descricao);
}
console.log("-----------------------------");
