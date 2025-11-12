import React from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import moment from 'moment';
import styled from 'styled-components';
import { auth } from '../firebase';

function Message({ user, message, timestamp }) {  // ✅ Accept timestamp
    const [userLoggedIn] = useAuthState(auth);

    if (!userLoggedIn) return null;

    const TypeOfMessage = user === userLoggedIn?.email ? Sender : Receiver;

    return (
        <Container>
            <TypeOfMessage>
                {message}  
                <Timestamp>
                    {timestamp
                        ? moment(
                            timestamp.seconds 
                              ? new Date(timestamp.seconds * 1000)  // ✅ Firestore Timestamp
                              : timestamp.toDate?.() || timestamp // ✅ Other formats
                          ).format("LT")  // ✅ Shows "11:26 AM"
                        : "..."}
                </Timestamp>
            </TypeOfMessage>
        </Container>
    );
}

export default Message;

const Container = styled.div``;

const MessageElement = styled.p`
    width: fit-content;
    padding: 15px;
    border-radius: 8px;
    margin: 10px;
    min-width: 60px;
    padding-bottom: 16px;
    position: relative;
    text-align: right;
`;

const Sender = styled(MessageElement)`
    margin-left: auto;
    background-color: #6f88eeff;
`;

const Receiver = styled(MessageElement)`
    background-color: whitesmoke;
    text-align: left;
`;

const Timestamp = styled.span`
    color: gray;
    padding: 5px;
    font-size: 9px;
    position: absolute;
    bottom: 0;
    text-align: right;
    right: 0;
`;
