import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Alert from 'react-bootstrap/Alert';
import Collapse from 'react-bootstrap/Collapse';
import ChatWindow from '../common/ChatWindow';
import Footer from '../common/FooterC'

const AgentHome = () => {

const navigate = useNavigate();

const [userName,setUserName]=useState('');
const [toggle,setToggle]=useState({});
const [agentComplaintList,setAgentComplaintList]=useState([]);


/******** LOAD DATA ********/

useEffect(()=>{

const getData=async()=>{

const user=JSON.parse(localStorage.getItem('user'));

if(user){

const {_id,name}=user;

setUserName(name);

const res=await axios.get(
`http://localhost:8000/allcomplaints/${_id}`
);

setAgentComplaintList(res.data);

}
else{

navigate('/');

}

};

getData();

},[]);



/******** STATUS → IN PROGRESS ********/

const handleInProgress=async(id)=>{

await axios.put(
`http://localhost:8000/complaint/${id}`,
{
status:"In Progress"
}
);

setAgentComplaintList(prev=>
prev.map(c=>
c._id===id
?{...c,status:"In Progress"}
:c
)
);

};



/******** STATUS → COMPLETED ********/

const handleCompleted=async(id)=>{

await axios.put(
`http://localhost:8000/complaint/${id}`,
{
status:"Resolved"
}
);

setAgentComplaintList(prev=>
prev.map(c=>
c._id===id
?{...c,status:"Resolved"}
:c
)
);

};



/******** MESSAGE ********/

const handleToggle=(id)=>{

setToggle(prev=>({

...prev,
[id]:!prev[id]

}));

};



/******** LOGOUT ********/

const LogOut=()=>{

localStorage.removeItem('user');

navigate('/');

};



return(

<>

<Navbar bg="dark">

<Container>

<Navbar.Brand className="text-white">

Hi Agent {userName}

</Navbar.Brand>


<Button
variant="danger"
onClick={LogOut}
>

Logout

</Button>

</Container>

</Navbar>



<div
style={{
display:"flex",
flexWrap:"wrap",
margin:"20px"
}}
>

{agentComplaintList.length>0?

agentComplaintList.map((c)=>{

const open=
toggle[c._id]||false;

return(

<Card
key={c._id}
style={{
width:"18rem",
margin:"10px"
}}
>

<Card.Body>

<Card.Title>

Name : {c.name}

</Card.Title>


<Card.Text>

Address : {c.address}

</Card.Text>


<Card.Text>

City : {c.city}

</Card.Text>


<Card.Text>

State : {c.state}

</Card.Text>


<Card.Text>

Pincode : {c.pincode}

</Card.Text>


<Card.Text>

Comment : {c.comment}

</Card.Text>


<Card.Text>

Status : {c.status}

</Card.Text>



{/* STATUS BUTTONS */}

<div
style={{
display:"flex",
gap:"10px",
marginTop:"10px"
}}
>

<Button
variant="warning"
onClick={()=>
handleInProgress(c._id)
}
>

In Progress

</Button>



<Button
variant="success"
onClick={()=>
handleCompleted(c._id)
}
>

Resolved

</Button>

</div>



<Button

className="mx-2 mt-2"

onClick={()=>
handleToggle(c._id)
}

>

Message

</Button>



<Collapse in={open}>

<div>

<Card body>

<ChatWindow

complaintId={c._id}

name={userName}

/>

</Card>

</div>

</Collapse>


</Card.Body>

</Card>

)

})

:

<Alert>

No complaints

</Alert>

}


</div>

<Footer/>

</>

)

}

export default AgentHome;