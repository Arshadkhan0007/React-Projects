import dayjs from 'dayjs';
import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from "../assets/user.png";
import LoadingGIF from "../assets/loading.gif";
import './ChatMessage.css';

export function ChatMessage(props) {
    const { message, sender, time } = props;
    return (
        <div className={
            sender === "user"
                ? "chat-message-user"
                : "chat-message-robot"
        }>
            
            {sender === "robot" && (
                <img src={RobotProfileImage} className="chat-display-picture" />
            )}

            <div className="chat-message-container">
                <div className="chat-message-text">
                    {
                        message === "loading"
                            ? (<img src={LoadingGIF} className="loading-gif" />)
                            : (<> {message} </>)
                    }
                </div>
                
                <div className="chat-message-time">
                    <p>{dayjs(time).format("HH:mma")}</p>
                </div>
            </div>
            

            {sender === "user" && (
                <img src={UserProfileImage} className="chat-display-picture" /> 
            )}

        </div>
    );
}