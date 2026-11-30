// First, let's import the mongoclient. Make sure to run "npm i mongodb" in this folder first.
const { MongoClient } = require('mongodb');
require('dotenv').config();


// Let's set up our database connection:
async function connectToDatabase() {
    // I am protecting my authentication information inside of a .env file.
    const db_password = process.env.PASSWORD;
    const username = process.env.USER;
    const YourConnectionStringAfterTheAtSymbol = process.env.CONNECTION_STRING; // This had errors when loading from .env
    // paste the uri from Atlas; edit the username and password to match yours.
    const uri = `mongodb+srv://${username}:${db_password}@${YourConnectionStringAfterTheAtSymbol}/}`

    // This is my connection string:
    //"mongodb+srv://bill:F5zL8hTHD2LzbiT3@sodv1251-fall26.diwywwu.mongodb.net/"

    // We must create a client to connect to a MongoDB deployment on Atlas. 
    const client = new MongoClient(uri);

    try {
        // Let's try to connect to our cluster:
        await client.connect();
        // And list our existing databases!
        await listDatabases(client);
    } catch (e) {
        console.error(e);
    } finally {
        // We'll close the connection afterward.
        await client.close();
    }
}

// Let's run our function:
connectToDatabase();

// let's define a function to retrieve our list of databases:
async function listDatabases(client) {
    // using our client (connection), let's access our databases
    const databasesList = await client.db().admin().listDatabases();
    console.log(`Databases:`);
    databasesList.databases.forEach(db => {
        console.log(`- ${db.name}`);
    });
}