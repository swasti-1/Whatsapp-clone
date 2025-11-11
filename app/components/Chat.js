"use client";

import React from "react";
import styled from "styled-components";
import { Avatar } from "@mui/material";
import getRecipientEmail from "../getRecipientEmail";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, query, where } from "firebase/firestore";
import { useRouter } from "next/navigation";

function Chat({ id, users }) {
  const router = useRouter();
  const [user] = useAuthState(auth);

  // Ensure `user` is defined before getting recipient email
  const recipientEmail = user ? getRecipientEmail(users, user) : null;

  

  // Only create Firestore query if `recipientEmail` is valid
  const recipientQuery =
    recipientEmail && recipientEmail.trim() !== ""
      ? query(collection(db, "users"), where("email", "==", recipientEmail))
      : null;

  const [recipientSnapshot] = useCollection(recipientQuery);
  console.log(recipientSnapshot);
  const recipient = recipientSnapshot?.docs?.[0]?.data();
  console.log(recipient);

  // Navigate to chat on click
  const enterChat = () => {
    router.push(`/chat/${id}`);
  };

  return (
    <Container onClick={enterChat}>
      {recipient ? (
        <UserAvatar src={recipient?.photoURL || ""}>
          {!recipient?.photoURL && recipientEmail[0].toUpperCase()}
        </UserAvatar>
      ) : (
        <UserAvatar>{recipientEmail ? recipientEmail[0].toUpperCase() : "?"}</UserAvatar>
      )}
      <p>{recipientEmail || "Unknown User"}</p>
    </Container>
  );
}

export default Chat;

const Container = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 15px;
  word-break: break-word;
  width: 100%;
  transition: background-color 0.2s ease-in-out;

  &:hover {
    background-color: #e9eaeb;
  }
`;

const UserAvatar = styled(Avatar)`
  margin: 5px;
  margin-right: 15px;
`;
