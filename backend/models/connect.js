import dotenv from 'dotenv'
dotenv.config()

import Sequelize from 'sequelize'

const sequelize = new Sequelize(
    process.env.MYSQLDATABASE,
    process.env.MYSQLUSERNAME, 
    process.env.MYSQLPASSWORD, 
    {
        host: process.env.DATABASEHOST,
        dialect: 'mysql'   
    }
)

sequelize.authenticate().then(() => {
    console.log('Banco de dados conectado com sucesso!')
}).catch((error) => {
    console.log('Erro ao se conectar ao banco de dados', error)
})

export default { Sequelize, sequelize }
