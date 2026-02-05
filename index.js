const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

// 🔑 حط توكن البوت هنا
const TOKEN = "MTQ2ODM5MjE5Njk3Mjc0NDgwOA.Grt0zX.hJEHV0-1AcRRiAN_JXgWx3eXxtZ_aFzmOxxvVs";

// 🆔 حط آي دي الروم الصوتي
const VOICE_CHANNEL_ID = "1468216365579243561";

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const channel = client.channels.cache.get(VOICE_CHANNEL_ID);
  if (!channel) {
    console.log("❌ الروم الصوتي غير موجود");
    return;
  }

  joinVoiceChannel({
    channelId: channel.id,
    guildId: channel.guild.id,
    adapterCreator: channel.guild.voiceAdapterCreator,
  });

  console.log("🎧 دخل الروم الصوتي");
});

client.login("MTQ2ODM5MjE5Njk3Mjc0NDgwOA.Grt0zX.hJEHV0-1AcRRiAN_JXgWx3eXxtZ_aFzmOxxvVs");
