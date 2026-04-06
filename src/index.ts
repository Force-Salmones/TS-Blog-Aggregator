import { CommandsRegistry, registerCommand, runCommand } from "./command";
import { handlerLogin } from "./handlerLogin";
import { exit } from "node:process";
import { handlerRegister } from "./handlerRegister";
import { handlerReset } from "./handlerReset";
import { handlerUsers } from "./handlerUsers";

async function main() {
  let registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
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