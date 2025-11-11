"use client"; // ✅ Ensure this is a Client Component

import { useParams } from "next/navigation"; // ✅ Correct import
import { useAuthState } from "react-firebase-hooks/auth";
import styled from "styled-components";
import { auth, db } from "../firebase";
import { Avatar, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, doc, query, orderBy, addDoc, setDoc, serverTimestamp, where } from "firebase/firestore";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import MicIcon from "@mui/icons-material/Mic";
import Message from "./Message";
import { useState } from "react";
import TimeAgo from "timeago-react"; // ✅ Import TimeAgo
import getRecipientEmail from "../getRecipientEmail";
import { useRef } from "react";

export default function ChatScreen({ chat, messages }) {
    const [user] = useAuthState(auth);
    const { id } = useParams(); 
    const [input, setInput] = useState("");
    const endOfMessagesRef = useRef(null);

    // ✅ Correct Firestore references
    const chatRef = doc(db, "chats", id);
    const messagesQuery = query(collection(chatRef, "messages"), orderBy("timestamp", "asc"));
    const [messagesSnapshot] = useCollection(messagesQuery);

    // ✅ Fix recipientSnapshot query
    const recipientQuery = query(
        collection(db, "users"),
        where("email", "==", getRecipientEmail(chat.users, user)) // Fix: Use chat.users, not chatRef.users
    );
    const [recipientSnapshot] = useCollection(recipientQuery);

    // ✅ Fix ShowMessages function
    const ShowMessages = () => {
        if (!messagesSnapshot || messagesSnapshot.empty) {
            return <p>No messages yet.</p>;
        }

        return messagesSnapshot.docs.map((message) => {
            const messageData = message.data();
            return (
                <Message
                    key={message.id}
                    user={messageData.user}
                    message={messageData.message || "No content"}
                    timestamp={messageData.timestamp}
                    photoURL={messageData.photoURL || ""}
                />
            );
        });
    };
    const scrolltobottom =()=>{
        endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" ,block :"start"});
    }
    // ✅ Fix sendMessage function
    const sendMessage = async (e) => {
        e.preventDefault();

        if (!user) return;

        // ✅ Update last seen timestamp
        await setDoc(doc(db, "users", user.uid), {
            lastSeen: serverTimestamp(),
        }, { merge: true });

        // ✅ Add new message to Firestore
        await addDoc(collection(db, "chats", id, "messages"), {
            timestamp: serverTimestamp(),
            message: input,
            user: user.email,
            photoURL: user.photoURL,
        });

        setInput("");
        scrolltobottom();
    };

    // ✅ Fix recipient info
    const recipient = recipientSnapshot?.docs?.[0]?.data();
    const recipientEmail = getRecipientEmail(chat.users, user);

    return (
        <Container>
            <Header>
                {recipient?.photoURL ? (
                    <Avatar src={recipient.photoURL} />
                ) : (
                    <Avatar>{recipientEmail[0]?.toUpperCase()}</Avatar>
                )}
                <HeaderInformation>
                    <h3>{recipientEmail}</h3>
                    {recipientSnapshot ? (
                        <p>
                            Last active: {" "}
                            {recipient?.lastSeen?.toDate() ? (
                                <TimeAgo datetime={recipient.lastSeen.toDate()} />
                            ) : "Unavailable"}
                        </p>
                    ) : <p>Loading...</p>}
                </HeaderInformation>
                <HeaderIcon>
                    <IconButton>
                        <AttachFileIcon />
                    </IconButton>
                    <IconButton>
                        <MoreVertIcon />
                    </IconButton>
                </HeaderIcon>
            </Header>
            
            <MessageContainer>
                {ShowMessages()}
                <EndOfMessage ref = {endOfMessagesRef} />
            </MessageContainer>

            <InputContainer onSubmit={sendMessage}>
                <InsertEmoticonIcon />
                <Input value={input} onChange={(e) => setInput(e.target.value)} />
                <button hidden disabled={!input} type="submit">
                    Send Message
                </button>
                <MicIcon />
            </InputContainer>
        </Container>
    );
}

// ✅ Styled Components
const Container = styled.div``;

const Header = styled.div`
    position: sticky;
    background-color: white;
    z-index: 100;
    top: 0;
    display: flex;
    padding: 11px;
    height: 80px;
    align-items: center;
    border-bottom: 1px solid whitesmoke;
`;

const HeaderInformation = styled.div`
    margin-left: 15px;
    flex: 1;
    > h3 {
        margin-bottom: 3px;
    }
    p {
        font-size: 14px;
        color: gray;
    }
`;

const HeaderIcon = styled.div``;

const MessageContainer = styled.div`
    padding: 30px;
    background-color: #e5ded8;
    min-height: 90vh;
`;

const EndOfMessage = styled.div`
   margin-bottom:50px;`;

const InputContainer = styled.form`
    display: flex;
    align-items: center;
    padding: 10px;
    position: sticky;
    bottom: 0;
    background-color: white;
    z-index: 100;
`;

const Input = styled.input`
    flex: 1;
    outline: 0;
    border: none;
    border-radius: 10px;
    background-color: whitesmoke;
    padding: 20px;
    margin-left: 10px;
    margin-right: 10px;
`;
