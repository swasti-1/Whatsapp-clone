"use client";

import styled from "styled-components";
import Avatar from "@mui/material/Avatar";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ChatIcon from "@mui/icons-material/Chat";
import { IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Button from "@mui/material/Button";
import * as EmailValidator from "email-validator";
import { auth, db } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { collection, addDoc, query, where } from "firebase/firestore";
import { useCollection } from "react-firebase-hooks/firestore";
import { useRouter } from "next/navigation"; // ✅ Import router
import Chat from "./Chat";

function Sidebar() {
    const [user] = useAuthState(auth);
    const router = useRouter();  // ✅ Initialize router

    const userChatRef = user?.email 
        ? query(collection(db, "chats"), where("users", "array-contains", user.email))
        : null;

    const [chatsSnapshot] = useCollection(userChatRef ?? undefined);

    const createChat = async () => {
        const input = prompt("Please enter an email address for the user you wish to chat with");
        if (!input) return;

        if (EmailValidator.validate(input) && !chatAlreadyExists(input) && input !== user.email) {
            try {
                await addDoc(collection(db, "chats"), {
                    users: [user.email, input]
                });
                console.log("Chat created successfully");
            } catch (error) {
                console.error("Error adding chat: ", error);
            }
        }
    };

    const chatAlreadyExists = (recipientEmail) => {
        return chatsSnapshot?.docs.some((chat) => 
            chat.data().users.includes(recipientEmail)
        );
    };

    // ✅ Fix Logout UI issue
    const handleSignOut = async () => {
        console.log("Sign-out clicked");
        try {
            await auth.signOut();
            console.log("User signed out successfully");
            router.push("/"); // ✅ Force redirect to login after logout
        } catch (error) {
            console.error("Sign-out error:", error);
        }
    };

    return (
        <Container>
            <Header>
                <div onClick={handleSignOut} style={{ cursor: "pointer" }}>
                    <UserAvatar src={user?.photoURL || ""}>
                        {!user?.photoURL && user?.email?.[0].toUpperCase()}
                    </UserAvatar>
                </div>
                <IconsContainer>
                    <IconButton>
                        <ChatIcon />
                    </IconButton>
                    <IconButton>
                        <MoreVertIcon />
                    </IconButton>
                </IconsContainer>
            </Header>
            <Search>
                <SearchIcon />
                <SearchInput placeholder="Search in chats" />
            </Search>
            <SidebarButton onClick={createChat}>Start a new chat</SidebarButton>
            {chatsSnapshot?.docs.map(chat => (
                <Chat key={chat.id} id={chat.id} users={chat.data().users} />
            ))}
        </Container>
    );
}

export default Sidebar;

const Container = styled.div`
  flex: 0.45;
  border-right: 1px solid whitesmoke;
  height: 100vh;
  overflow-y: scroll;
  min-height: 300px;
  max-width: 350px;
  ::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const Header = styled.div`
  display: flex;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 1;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  height: 80px;
  border-bottom: 1px solid whitesmoke;
`;

const UserAvatar = styled(Avatar)`
  cursor: pointer;
  :hover {
    opacity: 0.8;
  }
`;

const IconsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100px;
`;

const Search = styled.div`
  display: flex;
  align-items: center;
  padding: 20px;
  border-radius: 2px;
`;

const SearchInput = styled.input`
  outline-width: 0;
  border: none;
  flex: 1;
`;

const SidebarButton = styled(Button)`
  width: 100%;
  color: black;
  border-top: 1px solid whitesmoke;
  border-bottom: 1px solid whitesmoke;
`;
