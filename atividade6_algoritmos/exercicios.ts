// Atividade 6 - Prática de Algoritmos em TypeScript
// Algoritmos e lógica de programação – Prof. Arley

console.log("=== EXECUTANDO TESTES DA ATIVIDADE 6 ===\n");

// ============================================================================
// Exercício 1 - Detector de Palíndromos
// ============================================================================
console.log("--- EXERCÍCIO 1: Detector de Palíndromos ---");

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[^a-z0-9]/g, "");     // remove pontuação e espaços
}

function ehPalindromo(texto: string): boolean {
  const textoNormalizado = normalizarTexto(texto);
  let inicio = 0;
  let fim = textoNormalizado.length - 1;
  while (inicio < fim) {
    if (textoNormalizado[inicio] !== textoNormalizado[fim]) {
      return false;
    }
    inicio++;
    fim--;
  }
  return true;
}

// Casos de teste do PDF
const frases: string[] = [
  "A grama é amarga",
  "Roma me tem amor",
  "Socorram-me subi no ônibus em Marrocos",
  "TypeScript é legal",
  "Ana"
];

for (const frase of frases) {
  const resultado = ehPalindromo(frase);
  console.log(`Frase: "${frase}"`);
  if (resultado) {
    console.log("Resultado: É um palíndromo");
  } else {
    console.log("Resultado: Não é um palíndromo");
  }
  console.log("-----------------------------");
}


// ============================================================================
// Exercício 2 - Analisador de Senhas
// ============================================================================
console.log("\n--- EXERCÍCIO 2: Analisador de Senhas ---");

interface ResultadoSenha {
  pontuacao: number;
  classificacao: string;
}

function analisarSenha(senha: string): ResultadoSenha {
  let pontuacao = 0;
  
  if (senha.length >= 8) pontuacao++;
  if (/[A-Z]/.test(senha)) pontuacao++;
  if (/[a-z]/.test(senha)) pontuacao++;
  if (/[0-9]/.test(senha)) pontuacao++;
  if (/[^A-Za-z0-9]/.test(senha)) pontuacao++;

  let classificacao = "";
  if (pontuacao <= 2) {
    classificacao = "fraca";
  } else if (pontuacao === 3) {
    classificacao = "média";
  } else if (pontuacao === 4) {
    classificacao = "forte";
  } else {
    classificacao = "muito forte";
  }

  return { pontuacao, classificacao };
}

// Casos de teste do PDF
const senhas: string[] = [
  "abc",
  "abcdefghi",
  "Abcdefghi",
  "Abc12345",
  "Abc123@#"
];

for (const senha of senhas) {
  const resultado = analisarSenha(senha);
  console.log(`Senha: ${senha}`);
  console.log(`Pontuação: ${resultado.pontuacao}`);
  console.log(`Classificação: ${resultado.classificacao}`);
  console.log("-----------------------------");
}


// ============================================================================
// Exercício 3 - Catálogo de Criaturas Fantásticas
// ============================================================================
console.log("\n--- EXERCÍCIO 3: Catálogo de Criaturas Fantásticas ---");

interface Criatura {
  nome: string;
  tipo: string;
  nivelPerigo: number;
  habitat: string;
}

function listarCriaturas(criaturas: Criatura[]): void {
  console.log("Lista de Criaturas:");
  for (const criatura of criaturas) {
    console.log(`- Nome: ${criatura.nome}, Tipo: ${criatura.tipo}, Perigo: ${criatura.nivelPerigo}, Habitat: ${criatura.habitat}`);
  }
}

function buscarPorTipo(criaturas: Criatura[], tipoBuscado: string): Criatura[] {
  const resultado: Criatura[] = [];
  for (const criatura of criaturas) {
    if (criatura.tipo === tipoBuscado) {
      resultado.push(criatura);
    }
  }
  return resultado;
}

function encontrarMaisPerigosa(criaturas: Criatura[]): Criatura | null {
  if (criaturas.length === 0) return null;
  let maisPerigosa = criaturas[0];
  for (const criatura of criaturas) {
    if (criatura.nivelPerigo > maisPerigosa.nivelPerigo) {
      maisPerigosa = criatura;
    }
  }
  return maisPerigosa;
}

// Casos de teste do PDF
const criaturas: Criatura[] = [
  {
    nome: "Dragão Rubro",
    tipo: "Dragão",
    nivelPerigo: 10,
    habitat: "Montanhas Vulcânicas",
  },
  {
    nome: "Sereia das Profundezas",
    tipo: "Aquática",
    nivelPerigo: 6,
    habitat: "Oceano Abissal",
  },
  {
    nome: "Grifo Dourado",
    tipo: "Alado",
    nivelPerigo: 7,
    habitat: "Penhascos Altos",
  },
  {
    nome: "Basilisco Sombrio",
    tipo: "Réptil",
    nivelPerigo: 9,
    habitat: "Ruínas Antigas",
  },
  {
    nome: "Dragão de Gelo",
    tipo: "Dragão",
    nivelPerigo: 8,
    habitat: "Cordilheiras Congeladas",
  }
];

listarCriaturas(criaturas);
console.log("\nBusca por tipo: Dragão");
const dragoes = buscarPorTipo(criaturas, "Dragão");
for (const criatura of dragoes) {
  console.log(`${criatura.nome} - perigo ${criatura.nivelPerigo}`);
}

console.log("\nCriatura mais perigosa:");
const maisPerigosa = encontrarMaisPerigosa(criaturas);
if (maisPerigosa !== null) {
  console.log(`${maisPerigosa.nome} - perigo ${maisPerigosa.nivelPerigo}`);
} else {
  console.log("Nenhuma criatura cadastrada.");
}
console.log("-----------------------------");


// ============================================================================
// Exercício 4 - Simulador de Fila de Atendimento
// ============================================================================
console.log("\n--- EXERCÍCIO 4: Simulador de Fila de Atendimento ---");

function adicionarPessoa(fila: string[], nome: string): void {
  fila.push(nome);
}

function atenderPessoa(fila: string[]): string | null {
  if (fila.length === 0) {
    console.log("Não há pessoas na fila");
    return null;
  }
  const pessoaAtendida = fila.shift();
  return pessoaAtendida || null;
}

function listarFila(fila: string[]): void {
  if (fila.length === 0) {
    console.log("Fila vazia");
    return;
  }
  for (let i = 0; i < fila.length; i++) {
    console.log(`${i + 1} - ${fila[i]}`);
  }
}

// Casos de teste do PDF
const filaAtendimento: string[] = [];
adicionarPessoa(filaAtendimento, "Ana");
adicionarPessoa(filaAtendimento, "Bruno");
adicionarPessoa(filaAtendimento, "Carla");
adicionarPessoa(filaAtendimento, "Diego");

listarFila(filaAtendimento);
console.log("-----------------------------");
const primeiraPessoaAtendida = atenderPessoa(filaAtendimento);
if (primeiraPessoaAtendida !== null) {
  console.log(`Pessoa atendida: ${primeiraPessoaAtendida}`);
} else {
  console.log("Não há pessoas na fila para atendimento.");
}
console.log("-----------------------------");
listarFila(filaAtendimento);
console.log("-----------------------------");
console.log(`Pessoas aguardando: ${filaAtendimento.length}`);
console.log("-----------------------------");


// ============================================================================
// Exercício 5 - Decifrador de Mensagens Secretas
// ============================================================================
console.log("\n--- EXERCÍCIO 5: Decifrador de Mensagens Secretas ---");

function cifrarMensagem(mensagem: string, deslocamento: number): string {
  const alfabeto = "abcdefghijklmnopqrstuvwxyz";
  let resultado = "";
  for (const char of mensagem) {
    const isUpper = char === char.toUpperCase() && char !== char.toLowerCase();
    const cleanChar = char.toLowerCase();
    const posicao = alfabeto.indexOf(cleanChar);
    
    if (posicao !== -1) {
      const novaPosicao = (posicao + deslocamento) % 26;
      const charCifrado = alfabeto[novaPosicao];
      resultado += isUpper ? charCifrado.toUpperCase() : charCifrado;
    } else {
      resultado += char;
    }
  }
  return resultado;
}

function decifrarMensagem(mensagem: string, deslocamento: number): string {
  return cifrarMensagem(mensagem, 26 - deslocamento);
}

// Casos de teste
const msgOriginal = "Hello World! TypeScript";
const cifra = cifrarMensagem(msgOriginal, 3);
const decifra = decifrarMensagem(cifra, 3);

console.log(`Mensagem Original: ${msgOriginal}`);
console.log(`Mensagem Cifrada (deslocamento 3): ${cifra}`);
console.log(`Mensagem Decifrada: ${decifra}`);
console.log("-----------------------------");


// ============================================================================
// Exercício 6 - Ranking de Jogadores
// ============================================================================
console.log("\n--- EXERCÍCIO 6: Ranking de Jogadores ---");

interface Jogador {
  nome: string;
  pontuacao: number;
  fase: number;
}

function ordenarRanking(jogadores: Jogador[]): Jogador[] {
  const ranking = [...jogadores];
  for (let i = 0; i < ranking.length - 1; i++) {
    for (let j = i + 1; j < ranking.length; j++) {
      if (ranking[j].pontuacao > ranking[i].pontuacao) {
        const temp = ranking[i];
        ranking[i] = ranking[j];
        ranking[j] = temp;
      }
    }
  }
  return ranking;
}

function exibirRanking(jogadores: Jogador[]): void {
  const ranking = ordenarRanking(jogadores);
  console.log("Ranking de Jogadores:");
  for (let i = 0; i < ranking.length; i++) {
    console.log(`${i + 1} - ${ranking[i].nome}: ${ranking[i].pontuacao} pontos`);
  }
}

function buscarCampeao(jogadores: Jogador[]): Jogador | null {
  if (jogadores.length === 0) return null;
  const ranking = ordenarRanking(jogadores);
  return ranking[0];
}

// Casos de teste do PDF
const jogadores: Jogador[] = [
  { nome: "Luna", pontuacao: 8500, fase: 12 },
  { nome: "Caio", pontuacao: 7300, fase: 10 },
  { nome: "Maya", pontuacao: 9200, fase: 14 },
  { nome: "Ravi", pontuacao: 6800, fase: 9 },
  { nome: "Nina", pontuacao: 9200, fase: 13 }
];

exibirRanking(jogadores);
const campeao = buscarCampeao(jogadores);
if (campeao !== null) {
  console.log(`Campeão: ${campeao.nome}`);
  console.log(`Pontuação: ${campeao.pontuacao}`);
} else {
  console.log("Não há jogadores cadastrados.");
}
console.log("-----------------------------");


// ============================================================================
// Exercício 7 - Validador de CPF Simplificado
// ============================================================================
console.log("\n--- EXERCÍCIO 7: Validador de CPF Simplificado ---");

function limparCPF(cpf: string): string {
  return cpf.replace(/[.\-\s]/g, "");
}

function cpfPossuiApenasNumeros(cpf: string): boolean {
  return /^[0-9]+$/.test(cpf);
}

function cpfTemTodosDigitosIguais(cpf: string): boolean {
  if (cpf.length === 0) return true;
  const primeiro = cpf[0];
  for (const char of cpf) {
    if (char !== primeiro) {
      return false;
    }
  }
  return true;
}

function validarCPF(cpf: string): boolean {
  const cpfLimpo = limparCPF(cpf);
  
  if (cpfLimpo.length !== 11) {
    return false;
  }
  if (!cpfPossuiApenasNumeros(cpfLimpo)) {
    return false;
  }
  if (cpfTemTodosDigitosIguais(cpfLimpo)) {
    return false;
  }
  
  return true;
}

// Casos de teste do PDF
const cpfs: string[] = [
  "123.456.789-10",
  "111.111.111-11",
  "12345678910",
  "123.456.789",
  "123.456.789-AA",
  "00000000000",
  "987.654.321-00"
];

for (const cpf of cpfs) {
  const resultado = validarCPF(cpf);
  console.log(`CPF: ${cpf}`);
  if (resultado) {
    console.log("Resultado: CPF válido no formato simplificado");
  } else {
    console.log("Resultado: CPF inválido");
  }
  console.log("-----------------------------");
}


// ============================================================================
// Exercício 8 - Gerador de Estatísticas de Texto
// ============================================================================
console.log("\n--- EXERCÍCIO 8: Gerador de Estatísticas de Texto ---");

interface EstatisticasTexto {
  quantidadeCaracteres: number;
  quantidadePalavras: number;
  maiorPalavra: string;
  menorPalavra: string;
  quantidadeVogais: number;
  quantidadeConsoantes: number;
}

function separarPalavras(texto: string): string[] {
  const semPontuacao = texto.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "");
  const palavras = semPontuacao.trim().split(/\s+/);
  return palavras.filter((p) => p !== "");
}

function contarVogais(texto: string): number {
  const vogais = "aeiouáéíóúâêîôûãõàèìòùäëïöü";
  let contador = 0;
  for (const char of texto.toLowerCase()) {
    if (vogais.includes(char)) {
      contador++;
    }
  }
  return contador;
}

function encontrarMaiorPalavra(palavras: string[]): string {
  if (palavras.length === 0) return "";
  let maior = palavras[0];
  for (const palavra of palavras) {
    if (palavra.length > maior.length) {
      maior = palavra;
    }
  }
  return maior;
}

function encontrarMenorPalavra(palavras: string[]): string {
  if (palavras.length === 0) return "";
  let menor = palavras[0];
  for (const palavra of palavras) {
    if (palavra.length < menor.length) {
      menor = palavra;
    }
  }
  return menor;
}

function contarConsoantes(texto: string): number {
  const consoantes = "bcdfghjklmnpqrstvwxyz";
  let contador = 0;
  const normal = texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const char of normal) {
    if (consoantes.includes(char)) {
      contador++;
    }
  }
  return contador;
}

function gerarEstatisticas(texto: string): EstatisticasTexto {
  const palavras = separarPalavras(texto);
  
  return {
    quantidadeCaracteres: texto.length,
    quantidadePalavras: palavras.length,
    maiorPalavra: encontrarMaiorPalavra(palavras),
    menorPalavra: encontrarMenorPalavra(palavras),
    quantidadeVogais: contarVogais(texto),
    quantidadeConsoantes: contarConsoantes(texto),
  };
}

// Casos de teste do PDF
const textos: string[] = [
  "TypeScript é uma linguagem poderosa!",
  "A lógica de programação desenvolve o raciocínio.",
  "",
  "Olá, mundo!"
];

for (const texto of textos) {
  const estatisticas = gerarEstatisticas(texto);
  console.log(`Texto: "${texto}"`);
  console.log(`Quantidade de caracteres: ${estatisticas.quantidadeCaracteres}`);
  console.log(`Quantidade de palavras: ${estatisticas.quantidadePalavras}`);
  console.log(`Maior palavra: "${estatisticas.maiorPalavra}"`);
  console.log(`Menor palavra: "${estatisticas.menorPalavra}"`);
  console.log(`Quantidade de vogais: ${estatisticas.quantidadeVogais}`);
  console.log(`Quantidade de consoantes: ${estatisticas.quantidadeConsoantes}`);
  console.log("-----------------------------");
}


// ============================================================================
// Exercício 9 - Sistema de Missões de RPG
// ============================================================================
console.log("\n--- EXERCÍCIO 9: Sistema de Missões de RPG ---");

type StatusMissao = "pendente" | "em andamento" | "concluída";

interface Missao {
  titulo: string;
  dificuldade: number;
  recompensa: number;
  status: StatusMissao;
}

function listarMissoes(missoes: Missao[]): void {
  console.log("Todas as missões:");
  for (const m of missoes) {
    console.log(`- ${m.titulo} (Dif: ${m.dificuldade}, Rec: ${m.recompensa}, Status: ${m.status})`);
  }
}

function listarPendentes(missoes: Missao[]): void {
  console.log("Missões Pendentes:");
  for (const m of missoes) {
    if (m.status === "pendente") {
      console.log(m.titulo);
    }
  }
}

function calcularRecompensaConcluida(missoes: Missao[]): number {
  let total = 0;
  for (const m of missoes) {
    if (m.status === "concluída") {
      total += m.recompensa;
    }
  }
  return total;
}

function alterarStatus(missoes: Missao[], titulo: string, novoStatus: StatusMissao): boolean {
  for (const m of missoes) {
    if (m.titulo === titulo) {
      m.status = novoStatus;
      return true;
    }
  }
  return false;
}

// Casos de teste do PDF
const missoes: Missao[] = [
  {
    titulo: "Resgatar o ferreiro da vila",
    dificuldade: 3,
    recompensa: 120,
    status: "pendente"
  },
  {
    titulo: "Derrotar o dragão da montanha",
    dificuldade: 10,
    recompensa: 1000,
    status: "em andamento"
  },
  {
    titulo: "Encontrar a relíquia perdida",
    dificuldade: 7,
    recompensa: 500,
    status: "concluída"
  },
  {
    titulo: "Escoltar o mercador",
    dificuldade: 4,
    recompensa: 200,
    status: "pendente"
  },
  {
    titulo: "Explorar as ruínas antigas",
    dificuldade: 6,
    recompensa: 350,
    status: "concluída"
  }
];

listarMissoes(missoes);
listarPendentes(missoes);
const recompensaTotal = calcularRecompensaConcluida(missoes);
console.log(`Recompensa total das missões concluídas: ${recompensaTotal} moedas`);
console.log("-----------------------------");

const alterou = alterarStatus(
  missoes,
  "Resgatar o ferreiro da vila",
  "concluída"
);

if (alterou) {
  console.log("Status da missão alterado com sucesso.");
} else {
  console.log("Missão não encontrada.");
}
console.log("-----------------------------");
listarMissoes(missoes);

const novaRecompensaTotal = calcularRecompensaConcluida(missoes);
console.log(`Nova recompensa total das missões concluídas: ${novaRecompensaTotal} moedas`);
console.log("-----------------------------");


// ============================================================================
// Exercício 10 - Compactador de Texto
// ============================================================================
console.log("\n--- EXERCÍCIO 10: Compactador de Texto ---");

function compactarTexto(texto: string): string {
  if (texto.length === 0) {
    return "";
  }
  
  let resultado = "";
  let caractereAtual = texto[0];
  let contador = 1;
  
  for (let i = 1; i < texto.length; i++) {
    if (texto[i] === caractereAtual) {
      contador++;
    } else {
      resultado += caractereAtual + contador;
      caractereAtual = texto[i];
      contador = 1;
    }
  }
  
  resultado += caractereAtual + contador;
  return resultado;
}

// Casos de teste do PDF
const textosCompactar: string[] = [
  "aaabbcdddd",
  "aaaaa",
  "abc",
  "",
  "xxxyyyzzzz",
  "AABBCCCC"
];

for (const texto of textosCompactar) {
  const compactado = compactarTexto(texto);
  console.log(`Texto original: "${texto}"`);
  console.log(`Texto compactado: "${compactado}"`);
  console.log("-----------------------------");
}
