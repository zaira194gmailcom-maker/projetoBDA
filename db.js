const { MongoMemoryServer } = require('mongodb-memory-server');
const { mongo, Mongoose } = require('mongoose');
const Sequelize = require('sequelize');
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
})mongodb-MongoMemoryServer
Mongoose;

