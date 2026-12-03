// Exporta o produtosSeed atual (com variações já resolvidas) para produtos.json.
// Uso único para criar a fonte de dados do painel Python.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const srcPath = "src/data/produtos.ts";
let code = readFileSync(srcPath, "utf8");

// Remove imports de tipos (não existem em runtime) e troca o export.
code = code.replace(/import\s+type[^;]*;/g, "");
code = code.replace(/export\s+const\s+produtosSeed/, "const produtosSeed");

const js = ts.transpileModule(code, {
  compilerOptions: { module: "ESNext", target: "ES2020" },
}).outputText;

const dataUrl =
  "data:text/javascript," +
  encodeURIComponent(js + "\nexport { produtosSeed };");

const mod = await import(dataUrl);
writeFileSync(
  "src/data/produtos.json",
  JSON.stringify(mod.produtosSeed, null, 2) + "\n",
  "utf8",
);
console.log(`produtos.json gerado com ${mod.produtosSeed.length} produtos`);
