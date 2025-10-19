require('dotenv').config();
const { Telegraf } = require('telegraf');
const express = require('express');

const bot = new Telegraf(process.env.BOT_TOKEN);
const app = express();

app.use(express.json());
app.use(bot.webhookCallback('/bot'));

bot.start((ctx) => {
  ctx.reply('Добро пожаловать в NFTexa! Нажмите, чтобы открыть приложение.', {
    reply_markup: {
      inline_keyboard: [
        [{ text: 'Открыть MiniApp', web_app: { url: 'YOUR_MINIAPP_URL' } }],
      ],
    },
  });
});

bot.on('message', (ctx) => {
  ctx.reply('Используйте /start.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});