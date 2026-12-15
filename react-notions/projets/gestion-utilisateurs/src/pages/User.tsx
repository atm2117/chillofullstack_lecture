type Props = {
    name: string,
    gender: string,
    company: string,
    email: string,
    phone: string,
    address: string,
}

const User = (props:Props) => {
    return (
        <div className="user">
            <p>{props.name}</p>
            <p>{props.gender}</p>
            <p>{props.company}</p>
            <p>{props.email}</p>
            <p>{props.phone}</p>
            <p>{props.address}</p>
        </div>
    )
}

export default User;