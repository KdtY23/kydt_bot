require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

const prefix = process.env.PREFIX || '!';

client.once('ready', () => {
    console.log(`Bot sudah online sebagai ${client.user.tag}!`);
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === 'ping') {
        let sent = await message.channel.send('Pinging...');
        let latency = sent.createdTimestamp - message.createdTimestamp;
        sent.edit(`Response Time: (**${latency}ms**)`);
    }
});

client.login(process.env.DISCORD_TOKEN);
