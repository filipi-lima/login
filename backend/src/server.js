import express from 'express'
import Users from '../models/Users.js'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

app.post('/users', async (req, res) => {
    await Users.create({
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
    }).then((user) => {
        res.status(201).json(user)
    }).catch((error) => {
        res.send('Erro ao criar usuário: ', error)
    })
    
})

app.get('/users', async (req, res) => {
    await Users.findAll().then((users) => {
        res.status(200).send(users)
    }).catch((error) => {
        res.send('Erro ao listar os dados: ', error)
    })
})

app.get('/users/:id', async (req, res) => {
    await Users.findAll({ where: { 'id': req.params.id } }).then((users) => {
        res.status(200).send(users)
    }).catch((error) => {
        res.send('Erro ao listar os dados: ', error)
    })
})

app.patch('/users/:id', async (req, res) => {
    await Users.update(
        {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age,
        },
        {
            where: { 'id': req.params.id }
        }
    ).then(() => {
        res.status(200).send('Sucesso ao atualizar os dados!')
    }).catch((error) => {
        res.send('Erro ao atualizar os dados: ', error)
    })
})

app.delete('/users/:id', async (req, res) => {
    await Users.destroy({ where: { 'id': req.params.id } }).then(() => {
        res.status(200).send('Usuário deletado com sucesso!')
    }).catch((error) => {
        res.send('Erro ao deletar os dados: ', error)
    })
})

const port = 8081
app.listen(port, (error) => {
    if (error) {
        return console.log('Erro ao se conectar com o servidor: ', error)
    }

    console.log('Servidor rodando...')
})
