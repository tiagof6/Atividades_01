const fs = require("fs/promises");
const path = require("path");
const pool = require("../database/db");

const projectRoot = path.resolve(__dirname, "..", "..");
const sqlDir = path.resolve(__dirname, "init");
const seedDataDir = path.resolve(sqlDir, "seed-data");

// A ordem importa: esse array define a sequência exata de execução dos scripts.
const sqlFiles = [
  "schema-sql.sql",
  "seed-sql.sql"
];

// Configurações para lidar com permissão de leitura no Windows
const isWindows = process.platform === "win32";
const publicCsvPath = "C:/Users/Public/megasena.csv";

async function runSqlFiles() {
  const files = sqlFiles.map((fileName) => path.join(sqlDir, fileName));
  
  if (files.length === 0) {
    throw new Error(`Nenhum arquivo .sql encontrado em ${sqlDir}`);
  }
  
  let copiedToPublic = false;
  try {
    // Se for Windows, copia temporariamente o CSV para a pasta Pública onde o Postgres tem acesso
    if (isWindows) {
      const localCsv = path.join(seedDataDir, "megasena.csv");
      await fs.copyFile(localCsv, publicCsvPath);
      copiedToPublic = true;
      console.log("CSV copiado temporariamente para a pasta Pública para evitar erro de permissão.");
    }

    // Lê cada arquivo, ajusta caminhos locais e executa o SQL no banco configurado.
    for (const file of files) {
      let sql = await fs.readFile(file, "utf8");
      const relativeFile = path.relative(projectRoot, file).replaceAll(path.sep, "/");
      sql = prepareSql(sql);
      process.stdout.write(`Executando ${relativeFile}... `);
      await pool.query(sql);
      console.log("ok");
    }
  } finally {
    // Garante que o arquivo temporário seja apagado após a execução
    if (copiedToPublic) {
      try {
        await fs.unlink(publicCsvPath);
        console.log("Arquivo CSV temporário removido da pasta Pública.");
      } catch (err) {
        console.error("Aviso ao remover CSV temporário:", err.message);
      }
    }
    await pool.end();
  }
  console.log(`${files.length} arquivo(s) SQL executado(s).`);
}

function prepareSql(sql) {
  // Se for Windows, aponta o COPY para o caminho público temporário
  if (isWindows) {
    return sql.replace(/__SEED_DATA_DIR__/g, "C:/Users/Public");
  }
  
  const postgresPath = seedDataDir.replaceAll("\\", "/");
  return sql.replace(/__SEED_DATA_DIR__/g, postgresPath);
}

runSqlFiles().catch((error) => {
  console.error("Erro ao executar arquivos SQL:");
  console.error(error.message);
  process.exitCode = 1;
});
