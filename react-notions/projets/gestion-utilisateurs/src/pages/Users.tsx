import User from './User';

type User = {
    name: string,
    gender: string,
    company: string,
    email?: string,
    phone: string,
    address: string,
}

type Props = {
    users: User[]
}

const Users = ({users}:Props) => {
    return(
        <article className="grid grid-cols-2 gap-5">
            {users.map(({name,gender,company,email,phone,address}:User) => 
            <User name={name} gender={gender} 
            company={company} email={email}
            phone={phone}
            address={address}/>)}
        </article>
    )
}

export default Users;