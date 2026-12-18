import {App} from "@slack/bolt"
import {config} from "dotenv";

config();

const app = new App ({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hey there <@${event.user}>, welcome to my test channel!!! :yayayayayay::yayayayayay::yayayayayay::yayayayayay::yayayayayay:`);
        }
    });

    app.message(':wave:', async ({ message, say}) => {
        await say (`:wave:`);
    })

    app.message('What is this?', async ({ message, say}) => {
        await say (`This is a test channel for Welcoming Welcomer, a welcoming Slack bot. Welcome :wavey::wavey::wavey::wavey:`)
    })

    app.message('what is this', async ({ message, say }) => {
        await say (`This is a test channel for Welcoming Welcomer, a welcoming Slack bot. Welcome :wavey::wavey::wavey::wavey:`)
    })

    app.command('/welcome-all', async ({ command, ack, respond}) => {
        await ack();

        await respond(`<!channel> Welcome to this channel :wavey:!!!`);
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Slack bot is running');
})();