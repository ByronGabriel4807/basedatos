const { Pool } = require("pg");

module.exports = {
    HOST: 'ep-square-block-a7j96pfw-pooler.ap-southeast-2.aws.neon.tech',
    USER: 'neondb_owner',
    PASSWORD: 'npg_2ykibaVz5UmJ',
    DB: 'neondb',
    dialect: 'postgres',
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
    
}