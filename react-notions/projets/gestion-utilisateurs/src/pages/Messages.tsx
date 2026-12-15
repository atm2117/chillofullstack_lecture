import Message from "../Message"

type Message = {
    id: string;
    texte: string;
}

type Props = {
    messages?:Message[];
}

const Messages = (props: Props) => {

    return (
        <>
            {props.messages?.map((message: Message) => 
                <Message texte={message.texte} key={message.id} />
            )}
        </>
    )
}

export default Messages;