# Typescript Blog Aggregator (gator)

## Installation:
```
git clone "https://github.com/Force-Salmones/TS-Blog-Aggregator"
cd TS-Blog-Aggregator
npm install
```

(Linux only) Update postgres password:
```
sudo passwd postgres
```

Enter the psql shell with
```
psql postgres
```

And create a new database:
```
CREATE DATABASE dbNameHere;
```

(Linux only) Set the user password:
```
ALTER USER postgres PASSWORD 'yourPasswordHere';
```

You will need to manually crease ~/.gatorconfig.json with this structure:

```
{
  "db_url": "postgres://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/YOUR_DB_NAME"
}
```

## Commands:

### register
usage: 
```
npm run start register *name*
```
Register a new user

### login
usage:
```
npm run start login *name*
```
Switch to the specified user

### users
usage:
```
npm run start users
```
Lists all registered users

### addfeed
usage:
```
npm run start *feedName* *url*
```
Adds a feed to the database, and automatically follows it for the current user

### follow
usage:
```
npm run start follow *url*
```
Follow an existing feed for the current user

### unfollow
usage:
```
npm run start unfollow *url*
```
Unfollow a feed for the current user. Feeds with no followers are removed from the database

### following
usage:
```
npm run start following
```
Lists all currently followed feeds for the current user

### agg
usage:
```
npm run start agg *interval*
```
Interval should be an integer followed by *s*, *m* or *h* e.g. 1m for 1 minute
Collects new posts from all feeds in the database
May have to be run in a seperate terminal

### browse
usage:
```
npm run start browse *limit?*
```
Optional limit parameter
List newest posts from followed feeds for the current user

### reset
usage:
```
npm run start reset
```
Reset the database to an empty state
![Bobby](https://imgs.xkcd.com/comics/exploits_of_a_mom_2x.png)