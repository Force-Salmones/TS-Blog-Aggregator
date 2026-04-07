import { CommandsRegistry, registerCommand, runCommand } from "./command";
import { handlerLogin } from "./handlerLogin";
import { exit } from "node:process";
import { handlerRegister } from "./handlerRegister";
import { handlerReset } from "./handlerReset";
import { handlerUsers } from "./handlerUsers";
import { handlerAgg } from "./handlerAgg";
import { handlerAddFeed } from "./handlerAddFeed";
import { handlerFeeds } from "./handlerFeeds";
import { handlerFollow } from "./handlerFollow";
import { handlerFollowing } from "./handlerFollowing";
import { middlewareLoggedIn } from "./middleware";
import { handlerUnfollow } from "./handlerUnfollow";
import { handlerBrowse } from "./handlerBrowse"

async function main() {
  let registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(registry, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse));
  const [, , cmdName, ...args] = process.argv;

  if (!cmdName){
    console.log("No arguments supplied.")
    exit(1);
  }
try{
  await runCommand(registry, cmdName, ...args);
} catch (err) {
  console.log(err);
  process.exit(1);
}
  process.exit(0);
}

main();