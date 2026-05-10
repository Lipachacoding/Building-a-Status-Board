import React from "react";
import TicketInfo from './TicketInfo';
import "./StatusBoard.css";


import completedImg from "../images/completed.jpg";
import inProgressImg from "../images/inprogress.jpg";
import failedImg from "../images/failed.jpg";

function StatusBoard(){
    return (
        <div className='status-board'>
           <TicketInfo result="completed" image={completedImg} count={12}>
            Completed 
            </TicketInfo> 
            
            <TicketInfo result="progress" image={inProgressImg} alt= "In Progress" width="50" height="50"  count={5}>
                In Progress
            </TicketInfo>

            <TicketInfo result="failed" image={failedImg} count={3}>
                Failed
            </TicketInfo>

        </div>
    );
}

export default StatusBoard;
