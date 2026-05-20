require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    Events
} = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

const VERIFY_ROLE_ID = '1506141840607412224';
const VERIFY_CHANNEL_ID = '1506142035021664427';

client.once(Events.ClientReady, async () => {
    console.log(`${client.user.tag} is online!`);

    const channel = await client.channels.fetch(VERIFY_CHANNEL_ID);

    const embed = new EmbedBuilder()
        .setTitle('Verification')
        .setDescription('Please Verify To Get Full Access To The Server!.')
        .setColor('#6f1c1d');
        
    const button = new ButtonBuilder()
        .setCustomId('verify')
        .setLabel('Verify')
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder().addComponents(button);

    await channel.send({
        embeds: [embed],
        components: [row]
    });
});

client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isButton()) return;

    if (interaction.customId === 'verify') {
        const role = interaction.guild.roles.cache.get(VERIFY_ROLE_ID);

        await interaction.member.roles.add(role);

        await interaction.reply({
            content: 'You are now verified!',
            ephemeral: true
        });
    }
});

client.login(process.env.TOKEN);

