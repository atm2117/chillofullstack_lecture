import { Link } from "react-router";

type Props = {
  id?: string;
  name?: string;
  gender?: string;
  company?: string;
  email?: string;
  phone?: string;
  address?: string;
};

const User = (props: Props) => {
  const {
    id,
    name,
    gender,
    company,
    email = "Inconnue",
    phone,
    address,
  } = props;
  return (
    <Link
      to={`/users/${id}`}
      className="user bg-[#e3dddd] p-6 rounded-md border-2 border-solid border-[#cdcdcd]"
    >
      <p>{name}</p>
      <p>{email}</p>
    </Link>
  );
};

export default User;
