"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db, auth } from "@/app/firebase";
import ChatScreen from "@/app/components/ChatScreen";
import Sidebar from "@/app/components/Sidebar";
import { doc, getDoc, collection, getDocs, orderBy, query } from "firebase/firestore";
import styled from "styled-components";
import { useAuthState } from "react-firebase-hooks/auth";
import getRecipientEmail from "@/app/getRecipientEmail";

export default function Chat() {
  const { id } = useParams();
  const [user] = useAuthState(auth);
  const [chat, setChat] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!id) return;

    async function fetchChatData() {
      const chatRef = doc(db, "chats", id);
      const chatSnap = await getDoc(chatRef);

      const messagesQuery = query(collection(chatRef, "messages"), orderBy("timestamp", "asc"));
      const messagesSnap = await getDocs(messagesQuery);

      setMessages(
        messagesSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp ? doc.data().timestamp.toDate().getTime() : null,
        }))
      );

      if (chatSnap.exists()) {
        setChat({ id: chatSnap.id, ...chatSnap.data() });
      }
    }

    fetchChatData();
  }, [id]);

  // ✅ Dynamically update the page title when chat or user changes
  useEffect(() => {
    if (chat && user) {
      document.title = `Chat with ${getRecipientEmail(chat.users, user)}`;
    } else {
      document.title = "Loading chat...";
    }
  }, [chat, user]); // ✅ Runs when chat or user updates

  return (
    <Container>
      <Sidebar />
      <ChatContainer>
        {chat ? <ChatScreen chat={chat} messages={messages} /> : <p>Loading chat...</p>}
      </ChatContainer>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
`;

const ChatContainer = styled.div`
  flex: 1;
  overflow: scroll;
  height: 100vh;
  ::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;
