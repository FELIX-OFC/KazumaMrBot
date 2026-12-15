import 'dotenv/config';

export default {
  botName: 'Kazuma',
  prefix: '#',
  owner: '054446b52cb244427f7553be4ddf71abd50111866065fc1a3597b1cff4197ae037',
  session: {
    mnemonic: process.env.SESSION_MNEMONIC,
    password: process.env.SESSION_PASSWORD,
    pollInterval: 3000
  }
};
