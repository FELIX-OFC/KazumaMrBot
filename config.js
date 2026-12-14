import 'dotenv/config';

export default {
  botName: process.env.BOT_NAME,
  prefix: process.env.BOT_PREFIX,
  session: {
    mnemonic: process.env.SESSION_MNEMONIC,
    password: process.env.SESSION_PASSWORD,
    pollInterval: Number(process.env.SESSION_POLL_INTERVAL ?? 3000)
  }
};
