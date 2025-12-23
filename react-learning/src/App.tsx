import { useState,useEffect } from "react"


function App() {
const [users,setUsers] =useState([])
const [isLoading,setIsLoading]= useState(false)
const [error,setError]= useState(null)

useEffect(() =>{async function fetchUsers() {
  setIsLoading(true)
  setError(null)
  try{
    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    if(!response.ok){
      throw new Error("Не вдалося завантажити користувачів")
    }
    const data = await response.json()
    setUsers(data)
  }catch(error){
    setError(error.message || "Сталася помилка при завантаженні")
  }finally{
    setIsLoading(false)
  }
  
}
fetchUsers()
},[])

  return (
    <div>
    {isLoading && <p>Йде завантаження...</p>}
    {error && <p>Помилка: {error}</p>}
    <ul>
      {users.map((user) => <li key={user.id}>{user.name}</li>)}
    </ul>
    </div>
  )
}

export default App
