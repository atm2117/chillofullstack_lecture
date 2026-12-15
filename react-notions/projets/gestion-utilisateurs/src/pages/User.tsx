type Props = {
    name: string,
    gender: string,
    company: string,
    email?: string,
    phone: string,
    address: string,
}

const User = (props:Props) => {
    const {name,gender,company,email="Inconnue",phone,address} = props;
    return (
        <div className="user bg-[#e3dddd] p-6 rounded-md border-2 border-solid border-[#cdcdcd]">
            <p>{name}</p>
            <p>{gender}</p>
            <p>{company}</p>
            <p>{email}</p>
            <p>{phone}</p>
            <p>{address}</p>
        </div>
    )
}

export default User;