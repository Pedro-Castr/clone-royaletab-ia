import { spawn } from "node:child_process";

const porta = 3100;
const url = `http://localhost:${porta}`;

async function esperarServidor(processo) {
  const limite = Date.now() + 30_000;

  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(`O servidor encerrou com o código ${processo.exitCode}.`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 200));
    }
  }

  throw new Error(`O servidor não respondeu em ${url} dentro de 30 segundos.`);
}

// Sobe o build de produção antes dos testes e o desliga no fim, mesmo se algum falhar.
export default async function setup({ provide }) {
  const servidor = spawn("next", ["start", "--port", String(porta)], {
    stdio: "inherit",
    detached: true,
  });

  const desligar = () => {
    if (servidor.exitCode === null) process.kill(-servidor.pid, "SIGTERM");
  };

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("url", url);
  return desligar;
}
