import { ChatMessage } from '../components/ChatMessage';
import { useAutoScroll } from '../components/UseAutoScroll';
 function ChatMessages({ chatMessages}){
    const chatMessagesRef = useAutoScroll([chatMessages]);
    
    return (
    <div className="chat-messages-container"
    ref={chatMessagesRef}>
        {chatMessages.map((chatMessage) => {
        return (
        <ChatMessage 
            message = {chatMessage.message}
            sender = {chatMessage.sender}
            key = {chatMessage.id}
        />
        );
        })}
    </div>
    );
}

export default ChatMessages;