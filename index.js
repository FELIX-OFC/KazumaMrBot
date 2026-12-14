import { SessionClient, Identity, FileVaultStorage } from 'sesleys';
import config from './config.js';
import { loadCommands, handleMessage } from './handler.js';

async function startBot() {
  await loadCommands();

  const storage = new FileVaultStorage('./sessions/vault.json');
  const existing = await storage.load();

  let identity;
  if (existing) {
    identity = await Identity.unlock(existing, config.session.password);
  } else {
    const created = await Identity.fromMnemonic(config.session.mnemonic, config.session.password);
    identity = created.identity;
    await storage.save(created.vault);
  }

  const client = new SessionClient({
    identity: identity.identity,
    pollIntervalMs: config.session.pollInterval
  });

  client.on('log', ({ level, msg }) => {
    console.log(`[NET:${level}] ${msg}`);
  });

  client.on('ready', () => {
    console.log(`✅ ${config.botName} conectado y listo.`);
  });

  client.on('disconnected', ({ meta }) => {
    console.log('Desconectado:', meta);
  });

  client.on('error', (error) => {
    console.error('[ERROR]', error.message);
  });

  client.on('message', async (message) => {
    await handleMessage(client, message, config);
  });

  try {
    await client.connect();
  } catch (err) {
    console.error('[CONNECT FAILED]', err.message);
  }
}

startBot().catch(err => {
  console.error('Error al iniciar el bot:', err);
});

setInterval(() => {
  process.stdout.write('');
}, 1000 * 60 * 60);
