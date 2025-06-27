import { Telegraf, session } from "telegraf";
import "dotenv/config";

const bot = new Telegraf(process.env.BOT_TOKEN);

// Ativa sessão
bot.use(session());

bot.command("doar", (ctx) => {
  ctx.session ??= {};
  ctx.session.step = 1;
  ctx.reply("📦 Qual o título da doação?");
});

bot.on("text", async (ctx) => {
  ctx.session ??= {};

  switch (ctx.session.step) {
    case 1:
      ctx.session.titulo = ctx.message.text;
      ctx.session.step = 2;
      ctx.reply("✍️ Descrição da doação?");
      break;
    case 2:
      ctx.session.descricao = ctx.message.text;
      ctx.session.step = 3;
      ctx.reply("📂 Categoria da doação?");
      break;
    case 3:
      ctx.session.categoria = ctx.message.text;
      ctx.session.step = 4;
      ctx.reply("📅 Data de entrega? (YYYY-MM-DD)");
      break;
    case 4:
      ctx.session.dataEntrega = ctx.message.text;

      // Envia os dados para sua API
      const doacao = {
        titulo: ctx.session.titulo,
        descricao: ctx.session.descricao,
        categoria: ctx.session.categoria,
        dataEntrega: ctx.session.dataEntrega,
      };

      try {
        const response = await fetch("http://localhost:3000/api/doacoes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(doacao),
        });

        if (response.ok) {
          ctx.reply("✅ Doação registrada com sucesso!");
        } else {
          ctx.reply("❌ Erro ao registrar doação.");
        }
      } catch (err) {
        console.error("Erro ao enviar para API:", err);
        ctx.reply("❌ Erro ao conectar com o servidor.");
      }

      ctx.session = null;
      break;

    default:
      ctx.reply("Envie /doar para começar uma nova doação.");
  }
});

bot.launch();
console.log("🤖 Bot rodando...");
