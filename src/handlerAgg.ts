import { parse } from "node:path";
import { fetchFeed } from "./fetchFeed";
import { scrapeFeeds } from "./lib/db/queries/feeds";

export async function handlerAgg(cmdName: string, ...args: string[]){
if (args.length < 1){
    throw new Error("Insufficient arguments for agg");
}

    const time_between_reqs = parseDuration(args[0]);
    console.log(`Collecting feeds every ${args[0]}`);

    await scrapeFeeds().catch(handleError);

    const interval = setInterval(async () => {
        await scrapeFeeds().catch(handleError);
    }, time_between_reqs);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
        console.log("Shutting down feed aggregator...");
        clearInterval(interval);
        resolve();
    });
});
}

function parseDuration(durationStr: string): number {
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);

    if (!match){
        throw new Error("Invalid interval");
    }
    const value = parseInt(match[1], 10);
    const unit = match[2];

  
    switch (unit) {
    case 'ms': return value;
    case 's': return value * 1000;
    case 'm': return value * 60 * 1000;
    case 'h': return value * 60 * 60 * 1000;
    default: return 0;
  }
}

function handleError(err: unknown) {
    if (err instanceof Error) {
        console.error(err.message);
    } else {
        console.error("An unknown error occurred");
    }
}