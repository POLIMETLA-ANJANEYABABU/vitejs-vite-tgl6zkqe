function ChatItem({ chat, isSelected, onClick }) {
  return (
    <div
      className={`chat-item ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      {chat.name}
    </div>
  );
}

export default ChatItem;
