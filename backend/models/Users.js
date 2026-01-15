import db from './connect.js'

const Users = db.sequelize.define('users', {
    name: {
        type: db.Sequelize.STRING,
        allowNull: false
    },
    email: {
        type: db.Sequelize.STRING,
        allowNull: false
    },
    age: {
        type: db.Sequelize.INTEGER,
        allowNull: false
    }
})

Users.sync({ force: false })

export default Users
