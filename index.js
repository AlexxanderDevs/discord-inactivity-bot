require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  Partials,
  PermissionsBitField,
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Channel],
});

const usuarios = new Map();

const HORAS_24 = 24 * 60 * 60 * 1000;
const HORAS_48 = 48 * 60 * 60 * 1000;
const HORAS_72 = 72 * 60 * 60 * 1000;

client.once("ready", () => {
  console.log(`Bot conectado como ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  usuarios.set(message.author.id, {
    lastMessage: Date.now(),
    warned24: false,
    warned48: false,
  });

  console.log(`Actividad registrada: ${message.author.tag}`);
});

setInterval(async () => {
  const guild = await client.guilds.fetch(process.env.GUILD_ID).catch(() => null);
  if (!guild) return;

  const logChannel = await guild.channels
    .fetch(process.env.LOG_CHANNEL_ID)
    .catch(() => null);

  const ahora = Date.now();

  for (const [userId, data] of usuarios.entries()) {
    const tiempoInactivo = ahora - data.lastMessage;

    const member = await guild.members.fetch(userId).catch(() => null);
    if (!member) {
      usuarios.delete(userId);
      continue;
    }

    if (member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      continue;
    }

    if (tiempoInactivo >= HORAS_24 && !data.warned24) {
      await member.send(
        "⚠️ Has estado inactivo por 24 horas. Por favor participa en el servidor."
      ).catch(() => null);

      data.warned24 = true;

      if (logChannel) {
        logChannel.send(`⚠️ ${member.user.tag} recibió advertencia por 24 horas de inactividad.`);
      }
    }

    if (tiempoInactivo >= HORAS_48 && !data.warned48) {
      await member.send(
        "⚠️ Has estado inactivo por 48 horas. Si completas 72 horas sin escribir, serás baneado del servidor."
      ).catch(() => null);

      data.warned48 = true;

      if (logChannel) {
        logChannel.send(`⚠️ ${member.user.tag} recibió advertencia por 48 horas de inactividad.`);
      }
    }

    if (tiempoInactivo >= HORAS_72) {
      await member.ban({
        reason: "72 horas de inactividad sin escribir en el servidor.",
      }).catch(() => null);

      usuarios.delete(userId);

      if (logChannel) {
        logChannel.send(`🚫 ${member.user.tag} fue baneado por superar 72 horas de inactividad.`);
      }
    }
  }
}, 60 * 60 * 1000);

client.login(process.env.TOKEN);