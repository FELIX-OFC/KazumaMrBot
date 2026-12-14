export default {
  name: 'ping',
  alias: ['p'],
  category: 'general',
  description: 'Responde pong',

  async run(client, message, args, prefix, commandName, text) {
    await message.reply('🏓 Pong!');
  }
};
