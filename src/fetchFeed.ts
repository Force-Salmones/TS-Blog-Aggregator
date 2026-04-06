import { XMLParser } from "fast-xml-parser";


export async function fetchFeed(feedUrl: string) {
    const response = (await fetch(feedUrl, {
        method: "GET",
        headers: {
            "User-Agent": "gator"
        }
    }));

    if (!response.ok){
        throw new Error("Corrupted response");
    }
    const parser = new XMLParser();
    const obj = parser.parse(await response.text());
    if (!("channel" in obj.rss)){
        throw new Error("RSS feed retrieval failed");
    }
    if (!("title" in obj.rss.channel && "link" in obj.rss.channel && "description" in obj.rss.channel)){
        throw new Error("Corrupted RSS feed");
    }
    const { title, link, description } = obj.rss.channel;

    let items: RSSItem[] = [];
    if ("item" in obj.rss.channel){
        items = Array.isArray(obj.rss.channel.item) ? 
            [...obj.rss.channel.item.filter((e: object) => validateRSSItem(e))] 
            : (validateRSSItem(obj.rss.channel.item) ? [obj.rss.channel.item] : items);
    }

    return {
        channel: {
            title,
            link,
            description,
            item: items
        }
    };
}

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

function validateRSSItem(e: object): boolean {
    return(
    "title" in e &&
    "link" in e &&
    "description" in e &&
    "pubDate" in e &&
    typeof(e.title) === "string" &&
    typeof(e.link) === "string" &&
    typeof(e.description) === "string" &&
    typeof(e.pubDate) === "string"
    )
}