# Discord Inactivity Bot

Bot de Discord desarrollado con Node.js y discord.js para monitorear la inactividad de los usuarios dentro de un servidor.

## Funcionalidades

- Registro de actividad cuando un usuario envía mensajes.
- Advertencia automática después de 24 horas de inactividad.
- Segunda advertencia después de 48 horas de inactividad.
- Baneo automático después de 72 horas de inactividad.
- Registro de advertencias y baneos en un canal de logs.
- Exclusión de usuarios con permisos de administrador.

## Tecnologías utilizadas

- Node.js
- discord.js
- dotenv

## Variables de entorno

El proyecto utiliza un archivo `.env` con las siguientes variables:

```env
TOKEN=TU_TOKEN_DEL_BOT
GUILD_ID=ID_DE_TU_SERVIDOR
LOG_CHANNEL_ID=ID_DEL_CANAL_DE_LOGS
