interface UserCard {
    name:string,
    age:number,
    isOnline:boolean
}

interface UserListProps{
    users:UserCard[]
}

function UserList({users}:UserListProps){
  return(
    <>
    {users.map(user => (
        <div key = {user.name}>
            <h2>Name: {user.name}</h2>
            <p>Age: {user.age}</p>
            <p>Status: {user.isOnline ? 'Online' : 'Offline'}</p>
        </div>
    ))}
    </>
  )
}
export default UserList