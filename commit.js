const inquirer = require("inquirer");
const { execSync, spawn } = require("child_process");

const commitTypes = [
  { name: "feat     - Nova funcionalidade", value: "feat" },
  { name: "fix      - Correção de bug", value: "fix" },
  { name: "docs     - Alterações na documentação", value: "docs" },
  { name: "chore    - Tarefas técnicas (build, dependências)", value: "chore" },
  { name: "refactor - Refatoração sem mudar comportamento", value: "refactor" },
  { name: "test     - Adição ou ajuste de testes", value: "test" }
];

async function run() {
  try {
    const answers = await inquirer.prompt([
      {
        type: "list",
        name: "type",
        message: "Escolha o tipo de commit:",
        choices: commitTypes
      },
      {
        type: "input",
        name: "scope",
        message: "Escopo (ex: cv, header) [opcional]:"
      },
      {
        type: "input",
        name: "description",
        message: "Descrição curta do commit:",
        validate(input) {
          if (input.trim().length === 0) {
            return "A descrição não pode ficar vazia!";
          }
          if (input.length > 72) {
            return "A descrição deve ter no máximo 72 caracteres.";
          }
          return true;
        }
      }
    ]);

    const scopeFormatted = answers.scope ? `(${answers.scope})` : "";
    const message = `${answers.type}${scopeFormatted}: ${answers.description}`;

    const { confirmCommit } = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirmCommit",
        message: `Confirma a mensagem de commit?\n\n"${message}"\n`,
        default: true
      }
    ]);

    if (!confirmCommit) {
      console.log("Commit cancelado.");
      process.exit(0);
    }

    execSync("git add .", { stdio: "inherit" });
    execSync(`git commit -m "${message}"`, { stdio: "inherit" });

    const { push } = await inquirer.prompt([
      {
        type: "confirm",
        name: "push",
        message: "Deseja fazer push?",
        default: false
      }
    ]);

    if (push) {
      console.log("\nIniciando git push...\n");
      const gitPush = spawn("git", ["push"], { stdio: "inherit" });

      gitPush.on("close", (code) => {
        if (code === 0) {
          console.log("Push realizado com sucesso!");
        } else {
          console.error(`git push falhou com código ${code}`);
        }
      });
    }

  } catch (error) {
    console.error("Erro:", error.message);
  }
}

run();
