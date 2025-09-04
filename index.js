// index.js
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const altura = parseInt(await ask("Informe a altura da pirâmide: "));
  if (isNaN(altura) || altura <= 0) {
    console.log("Altura inválida.");
    rl.close();
    return;
  }

  let caractere = await ask("Informe o caractere para desenhar: ");
  if (!caractere) caractere = "*";
  caractere = caractere[0]; // usa só o primeiro caractere informado

  const qtd = parseInt(await ask("Quantas pirâmides (1, 2 ou 3)? "));
  if (![1, 2, 3].includes(qtd)) {
    console.log("Quantidade inválida. Use 1, 2 ou 3.");
    rl.close();
    return;
  }

  const invertida = (await ask("Invertida? (s/n): ")).toLowerCase() === "s";

  console.log("\n--- Pirâmide ---\n");

  // largura fixa que cada "caixa" de pirâmide vai ocupar (esquerda + blocos + direita)
  const pyramidWidth = (altura - 1) + (2 * altura - 1); // = 3*altura - 2
  const gap = "  "; // espaço entre pirâmides (2 espaços)

  for (let linha = 0; linha < altura; linha++) {
    const nivel = invertida ? altura - linha : linha + 1;
    const numChars = 2 * nivel - 1;
    const leftPad = altura - nivel;

    const left = " ".repeat(leftPad);
    const blocks = caractere.repeat(numChars);
    const rightPad = pyramidWidth - leftPad - numChars;
    const right = " ".repeat(rightPad);

    // esta string representa uma pirâmide (sempre com length === pyramidWidth)
    const pyramidStr = left + blocks + right;

    // monta a linha com qtd pirâmides: se for a primeira (índice 0) e qtd>1 ela fica "invisível"
    let lineStr = "";
    for (let i = 0; i < qtd; i++) {
      if (i === 0 && qtd > 1) {
        lineStr += " ".repeat(pyramidWidth); // pirâmide da esquerda invisível
      } else {
        lineStr += pyramidStr;
      }
      if (i < qtd - 1) lineStr += gap;
    }

    // remove espaços no final para visual limpo (não afeta alinhamento entre pirâmides)
    console.log(lineStr.replace(/\s+$/g, ""));
  }

  // total de linhas exibidas no console (as pirâmides compartilham linhas)
  console.log(`\nTotal de linhas: ${altura}`);

  rl.close();
})();
