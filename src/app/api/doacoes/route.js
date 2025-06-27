import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "data", "doacoes.json");

export async function POST(request) {
  try {
    const data = await request.json();
    const { titulo, descricao, categoria, dataEntrega } = data;

    // Lê as doações existentes
    const fileData = fs.readFileSync(filePath, "utf-8");
    const doacoes = JSON.parse(fileData);

    // Adiciona a nova doação
    const novaDoacao = {
      id: Date.now(), // id único simples
      titulo,
      descricao,
      categoria,
      dataEntrega,
    };

    doacoes.push(novaDoacao);

    // Salva no arquivo
    fs.writeFileSync(filePath, JSON.stringify(doacoes, null, 2));

    return new Response(
      JSON.stringify({ message: "Doação salva com sucesso!" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Erro ao salvar doação:", error);
    return new Response(
      JSON.stringify({ error: "Erro ao processar a doação" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}


export async function GET() {
  try {
    const fileData = fs.readFileSync(filePath, "utf-8");
    const doacoes = JSON.parse(fileData);

    return new Response(JSON.stringify(doacoes), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Erro ao ler doações:", error);
    return new Response(JSON.stringify({ error: "Erro ao ler doações" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
