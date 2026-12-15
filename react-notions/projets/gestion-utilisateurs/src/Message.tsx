type Props = {
    firstName?: string;
    lastName?: string;
    address?: string;
    age?: number;
    phone?: string;
    texte?: string;
}

const Message = (props: Props)=> {
    return (
        <div className="messages">
            {props.firstName && props.lastName && <span>Bonjour, {props.firstName} {props.lastName}</span>}
            {props.address && <span> de {props.address}</span>}
            {props.age && <span> âgé de {props.age} ans</span>}
            {props?.phone ? <span> a contacter au {props.phone}</span> : null}
            {props.texte && <span>{props.texte}</span>}
        </div>
    )
}
export default Message;