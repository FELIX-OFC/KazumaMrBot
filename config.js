import 'dotenv/config';

export default {
  botName: 'Kazuma',
  prefix: '#',
  owner: null,
  session: {
    mnemonic: process.env.SESSION_MNEMONIC,
    password: process.env.SESSION_PASSWORD,
    pollInterval: 3000
  }
};
