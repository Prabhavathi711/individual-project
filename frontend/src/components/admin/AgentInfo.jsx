import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Alert from 'react-bootstrap/Alert';
import { Container } from 'react-bootstrap';
import Collapse from 'react-bootstrap/Collapse';
import Form from 'react-bootstrap/Form';
import Footer from '../common/FooterC';
import axios from 'axios';

const AgentInfo = () => {

   const [agentList, setAgentList] = useState([]);
   const [openRow, setOpenRow] = useState(null);
   const [loading, setLoading] = useState(false);
   const [message, setMessage] = useState("");

   const [updateAgent, setUpdateAgent] = useState({
      name: '',
      email: '',
      phone: '',
      work: ''
   });

   /**************** FETCH AGENTS ****************/

   const fetchAgents = async () => {
      try {

         setLoading(true);

         const response = await axios.get(
            "http://localhost:8000/AgentUsers"
         );

         setAgentList(response.data);

      } catch (error) {

         console.log("Fetch Error:", error);
         setMessage("❌ Failed to load agents");

      } finally {
         setLoading(false);
      }
   };

   useEffect(() => {
      fetchAgents();
   }, []);

   /**************** HANDLE INPUT CHANGE ****************/

   const handleChange = (e) => {

      setUpdateAgent({
         ...updateAgent,
         [e.target.name]: e.target.value
      });

   };

   /**************** TOGGLE UPDATE FORM ****************/

   const handleToggle = (agent) => {

      if (openRow === agent._id) {
         setOpenRow(null);
         return;
      }

      setOpenRow(agent._id);

      setUpdateAgent({
         name: agent.name || '',
         email: agent.email || '',
         phone: agent.phone || '',
         work: agent.work || ''
      });

   };

   /**************** UPDATE AGENT ****************/

   const handleSubmit = async (e) => {

      e.preventDefault();

      if (!openRow) return;

      try {

         await axios.put(
            `http://localhost:8000/AgentUsers/${openRow}`,
            updateAgent
         );

         setMessage("✅ Agent Updated Successfully");

         fetchAgents();
         setOpenRow(null);

      } catch (error) {

         console.log("Update Error:", error);
         setMessage("❌ Update Failed");

      }

   };

   /**************** DELETE AGENT ****************/

   const deleteAgent = async (userId) => {

      const confirmed = window.confirm(
         "Are you sure you want to delete this agent?"
      );

      if (!confirmed) return;

      try {

         await axios.delete(
            `http://localhost:8000/AgentUsers/${userId}`
         );

         setMessage("✅ Agent Deleted Successfully");

         fetchAgents();

      } catch (error) {

         console.log("Delete Error:", error);
         setMessage("❌ Delete Failed");

      }

   };

   return (
      <>
         <Container className="mt-4">

            <h3 className="mb-3 text-primary">
            </h3>

            {message && (
               <Alert
                  variant={message.includes("❌") ? "danger" : "success"}
                  onClose={() => setMessage("")}
                  dismissible
               >
                  {message}
               </Alert>
            )}

            {loading ? (

               <h5>Loading Agents...</h5>

            ) : (

               <Table striped bordered hover responsive>

                  <thead>
                     <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Work</th>
                        <th>Action</th>
                     </tr>
                  </thead>

                  <tbody>

                     {agentList.length > 0 ? (

                        agentList.map((agent) => {

                           const open = openRow === agent._id;

                           return (
                              <React.Fragment key={agent._id}>

                                 <tr>
                                    <td>{agent.name}</td>
                                    <td>{agent.email}</td>
                                    <td>{agent.phone}</td>
                                    <td>{agent.work}</td>

                                    <td>

                                       <Button
                                          variant="warning"
                                          size="sm"
                                          className="me-2"
                                          onClick={() => handleToggle(agent)}
                                       >
                                          Update
                                       </Button>

                                       <Button
                                          variant="danger"
                                          size="sm"
                                          onClick={() => deleteAgent(agent._id)}
                                       >
                                          Delete
                                       </Button>

                                    </td>
                                 </tr>

                                 {/* UPDATE FORM ROW */}

                                 <tr>
                                    <td colSpan="5" style={{ padding: 0 }}>

                                       <Collapse in={open}>
                                          <div className="p-3 bg-light">

                                             <Form onSubmit={handleSubmit}>

                                                <div className="row g-2">

                                                   <div className="col-md-3">
                                                      <Form.Control
                                                         type="text"
                                                         name="name"
                                                         placeholder="Name"
                                                         value={updateAgent.name}
                                                         onChange={handleChange}
                                                         required
                                                      />
                                                   </div>

                                                   <div className="col-md-3">
                                                      <Form.Control
                                                         type="email"
                                                         name="email"
                                                         placeholder="Email"
                                                         value={updateAgent.email}
                                                         onChange={handleChange}
                                                         required
                                                      />
                                                   </div>

                                                   <div className="col-md-2">
                                                      <Form.Control
                                                         type="text"
                                                         name="phone"
                                                         placeholder="Phone"
                                                         value={updateAgent.phone}
                                                         onChange={handleChange}
                                                         required
                                                      />
                                                   </div>

                                                   <div className="col-md-2">
                                                      <Form.Control
                                                         type="text"
                                                         name="work"
                                                         placeholder="Work"
                                                         value={updateAgent.work}
                                                         onChange={handleChange}
                                                         required
                                                      />
                                                   </div>

                                                   <div className="col-md-2">
                                                      <Button
                                                         variant="success"
                                                         type="submit"
                                                      >
                                                         Save
                                                      </Button>
                                                   </div>

                                                </div>

                                             </Form>

                                          </div>
                                       </Collapse>

                                    </td>
                                 </tr>

                              </React.Fragment>
                           );

                        })

                     ) : (

                        <tr>
                           <td colSpan="5">
                              <Alert variant="info" className="text-center mb-0">
                                 No Agents Found
                              </Alert>
                           </td>
                        </tr>

                     )}

                  </tbody>

               </Table>

            )}

         </Container>

         <Footer />
      </>
   );
};

export default AgentInfo;