import './style.css'
import Trash from '../../assets/trash.png'
import api from '../../services/api.js'
import { useEffect, useState, useRef } from 'react'

// UseEffect: tem diversa funcionalidades e uma delas é rodar apenas quando a página estiver pronta
// useStates: cria "váriaveis especiais" que permitem que atrávez delas você mude os elementos no DOM, coisa que não é permetida com váriaveis convencionais
// useRef: permite que você consuma valores de elementos DOM, como o "value" do input

function Home() {
  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputEmail = useRef()
  const inputAge = useRef()

  async function getUsers() {
    const usersFromApi = await api.get('/users')
    setUsers(usersFromApi.data)
  }

  async function createUser() {
    await api.post('/users', {
      name: inputName.current.value,
      email: inputEmail.current.value,
      age: inputAge.current.value
    })

    await getUsers()

    inputName.current.value = ''
    inputEmail.current.value = ''
    inputAge.current.value = ''
  }

  async function deleteUser(id) {
    await api.delete(`/users/${id}`)
    getUsers()
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <main className='container'>
      <form>
        <h1>Login</h1>

        <input 
          type='text' 
          name='name' 
          className='name' 
          placeholder='Name' 
          required
          ref={inputName}
        />
        <input 
          type='email' 
          name='email'
          className='email' 
          placeholder='Email' 
          required
          ref={inputEmail}
        />
        <input 
          type='number' 
          name='age'
          className='age' 
          placeholder='Age' 
          min={0} 
          max={120} 
          required
          ref={inputAge}
        />
        
        <button type='button' onClick={createUser}>Submit</button>
      </form>

      
      {users.map((user) => (
        <div key={user.id} className='card'>
          <div className='content'>
            <span><b>Name: </b> {user.name}</span>
            <span><b>Email: </b> {user.email}</span>
            <span><b>Age: </b> {user.age}</span>
          </div>
          <button onClick={() => deleteUser(user.id)}>
            <img src={Trash} />
          </button>
        </div>
      ))}
    </main>
  )
}

export default Home
