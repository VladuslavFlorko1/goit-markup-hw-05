// App.tsx
import './App.css'
import UserList from "./components/UserCard";   // краще так, без .tsx

const users = [
  { name: 'Valera', age: 22, isOnline: true },
  { name: 'Anna', age: 22, isOnline: true },
  { name: 'Vlad', age: 25, isOnline: false },
]

function App() {
  return (
    <>
      <UserList users={users} />
    </>
  )
}

export default App

