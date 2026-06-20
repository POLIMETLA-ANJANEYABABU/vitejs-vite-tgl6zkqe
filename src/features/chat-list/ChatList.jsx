import ChatItem from './ChatItem';

function ChatList({ chats, selectedChatId, onSelectChat }) {
  return (
    <div className="chat-list">
      {chats.map((chat) => (
        <ChatItem
          key={chat.id}
          chat={chat}
          isSelected={chat.id === selectedChatId}
          onClick={() => onSelectChat(chat.id)}
        />
      ))}
    </div>
  );
}

export default ChatList;
