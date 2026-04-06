import fs from "fs";
import os from "os";

type Config = {
    dbUrl: string,
    currentUserName: string,
}

export function setUser(username: string){
    const config = readConfig();
    const jsonData = JSON.stringify(
        {
            db_url: config.dbUrl,
            current_user_name: username
        }
    );
    fs.writeFileSync(`${os.homedir()}/.gatorconfig.json`, jsonData)
}

export function readConfig(){
    const jsonData = fs.readFileSync(`${os.homedir()}/.gatorconfig.json`, 'utf8');
    const rawConfig = JSON.parse(jsonData);
    if (!("db_url" in rawConfig &&
          "current_user_name" in rawConfig &&
          typeof(rawConfig.db_url) === "string" &&
          typeof(rawConfig.current_user_name) === "string"
    )){
        throw new Error("Invalid config");
    }
    const config: Config = {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name
    };
    return config;
}