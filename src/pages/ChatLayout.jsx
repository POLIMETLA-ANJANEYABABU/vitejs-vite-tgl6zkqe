import { useState } from "react";
import ChatList from "../features/chat-list/ChatList";
import { chats } from "../features/chat-list/chats";
import "../features/chat-list/chat-list.css";

function ChatLayout() {
  const [selectedChatId, setSelectedChatId] = useState(1);

    return (
        <div>
              <ChatList
                      chats={chats}
                              selectedChatId={selectedChatId}
                                      onSelectChat={setSelectedChatId}
                                            />
                                                </div>
                                                  );
                                                  }

                                                  export default ChatLayout;