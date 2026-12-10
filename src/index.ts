import { Client, GatewayIntentBits, Message, OmitPartialGroupDMChannel, EmojiIdentifierResolvable, Guild, GuildEmoji } from "discord.js";

const EMOJI_NAME:string = 'ivebeenabadbrother';

// this is the most evil line of regex ever writen
const DATE_REGEX:RegExp = /\b(?:dec(?:ember)?\.?\s*(?:30(?:th)?|thirtieth|thirty)|(?:30(?:th)?|thirtieth)\s+(?:of\s+)?dec(?:ember)?|12[\/.-]30|30[\/.-]12)\b/mi;
const BRO_REGEX:RegExp = /\b(8|eight|bro|brother|the story continues|family bigger than 3)\b/mi;

let client:Client;

async function main():Promise<void>
{
  if (process.env.NODE_ENV !== 'production')
  {
    const dotenv = await import('dotenv');
    dotenv.config();
  }

  client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ]
  });

  client.on('clientReady', () => {
    if (!client.user) return;
    console.log(`${client.user.displayName} has been a BAD brother...`);
  });
  client.on('messageCreate', onMessage);

  client.login(process.env.TOKEN);
}

async function onMessage(message: OmitPartialGroupDMChannel<Message<boolean>>): Promise<void>
{
  if (!DATE_REGEX.test(message.content) && !BRO_REGEX.test(message.content)) return;

  console.log(`"${message.content}" contains the word... :pureevil:`);

  try
  {
    const id:EmojiIdentifierResolvable = findEmoji(message.guild);
    await message.react(id);
  }
  catch(e:any)
  {
    console.log('Failed to react! Eric Whoopsie!');
    console.error(e);
  }
}

function findEmoji(guild: Guild | null): EmojiIdentifierResolvable
{
  const findFunc = (emoji: GuildEmoji) => emoji.name == EMOJI_NAME;

  const guildEmoji:GuildEmoji | undefined = guild?.emojis.cache.find(findFunc);
  if (guildEmoji) return guildEmoji.identifier;

  const randomEmoji:GuildEmoji | undefined = client.emojis.cache.filter(findFunc).random();
  if (randomEmoji) return randomEmoji.identifier;

  // fallback
  return '😄';
}

void main();