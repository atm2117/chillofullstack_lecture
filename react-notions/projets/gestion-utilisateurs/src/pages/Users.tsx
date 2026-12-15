import User from './User';

type User = {
    name: string,
    gender: string,
    company: string,
    email: string,
    phone: string,
    address: string,
}

type Props = {
    users: User[]
}

const Users = (props:Props) => {
    return(
        <article className="users">
            {props.users.map((user:User) => 
            <User name={user.name} gender={user.gender} 
            company={user.company} email={user.email}
            phone={user.phone}
            address={user.address}/>)}
        </article>
    )
}

export default Users;