import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Alert from 'react-bootstrap/Alert';
import { Container } from 'react-bootstrap';
import Collapse from 'react-bootstrap/Collapse';
import Form from 'react-bootstrap/Form';
import Footer from '../common/FooterC'
import axios from 'axios';

const UserInfo = () => {

   const [ordinaryList, setOrdinaryList] = useState([]);
   const [toggle, setToggle] = useState({});
   const [updateUser, setUpdateUser] = useState({
      name: '',
      email: '',
      phone: '',
   });

   /* ================= FETCH USERS ================= */

   const fetchUsers = async () => {
      try {
         const response = await axios.get('http://localhost:8000/OrdinaryUsers');
         setOrdinaryList(response.data);
      } catch (error) {
         console.log(error);
      }
   };

   useEffect(() => {
      fetchUsers();
   }, []);

   /* ================= HANDLE CHANGE ================= */

   const handleChange = (e) => {
      setUpdateUser({
         ...updateUser,
         [e.target.name]: e.target.value
      });
   };

   /* ================= UPDATE USER ================= */

   const handleSubmit = async (e, user_id) => {
      e.preventDefault();   // 🔥 IMPORTANT (prevents reload)

      if (!updateUser.name && !updateUser.email && !updateUser.phone) {
         alert("At least one field must be filled");
         return;
      }

      const confirmed = window.confirm("Are you sure you want to update the user?");
      if (!confirmed) return;

      try {
         await axios.put(`http://localhost:8000/user/${user_id}`, updateUser);
         alert("User updated successfully");

         setUpdateUser({ name: '', email: '', phone: '' });

         fetchUsers();   // refresh table

      } catch (err) {
         console.log(err);
      }
   };

   /* ================= DELETE USER ================= */

   const deleteUser = async (userId) => {

      const confirmed = window.confirm("Are you sure you want to delete the user?");
      if (!confirmed) return;

      try {
         await axios.delete(`http://localhost:8000/OrdinaryUsers/${userId}`);

         // Remove deleted user from state
         setOrdinaryList(prev =>
            prev.filter((user) => user._id !== userId)
         );

         alert("User deleted successfully");

      } catch (error) {
         console.log(error);
      }
   };

   /* ================= TOGGLE COLLAPSE ================= */

   const handleToggle = (userId) => {
      setToggle((prevState) => ({
         ...prevState,
         [userId]: !prevState[userId],
      }));
   };

   return (
      <>
         <div className="body">
            <Container>
               <Table striped bordered hover>
                  <thead>
                     <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                     </tr>
                  </thead>

                  <tbody>
                     {ordinaryList.length > 0 ? (
                        ordinaryList.map((user) => {
                           const open = toggle[user._id] || false;

                           return (
                              <tr key={user._id}>
                                 <td>{user.name}</td>
                                 <td>{user.email}</td>
                                 <td>{user.phone}</td>
                                 <td>

                                    {/* UPDATE BUTTON */}
                                    <Button
                                       onClick={() => handleToggle(user._id)}
                                       className='mx-2'
                                       variant="outline-warning"
                                    >
                                       Update
                                    </Button>

                                    {/* UPDATE FORM */}
                                    <Collapse in={open}>
                                       <div className="p-3">
                                          <Form onSubmit={(e) => handleSubmit(e, user._id)}>
                                             <Form.Group className="mb-2">
                                                <Form.Label>Full Name</Form.Label>
                                                <Form.Control
                                                   name='name'
                                                   value={updateUser.name}
                                                   onChange={handleChange}
                                                   type="text"
                                                   placeholder="Enter name"
                                                />
                                             </Form.Group>

                                             <Form.Group className="mb-2">
                                                <Form.Label>Email</Form.Label>
                                                <Form.Control
                                                   name='email'
                                                   value={updateUser.email}
                                                   onChange={handleChange}
                                                   type="email"
                                                   placeholder="Enter email"
                                                />
                                             </Form.Group>

                                             <Form.Group className="mb-2">
                                                <Form.Label>Phone</Form.Label>
                                                <Form.Control
                                                   name='phone'
                                                   value={updateUser.phone}
                                                   onChange={handleChange}
                                                   type="tel"
                                                   placeholder="Enter phone"
                                                />
                                             </Form.Group>

                                             <Button size='sm' variant="outline-success" type="submit">
                                                Submit
                                             </Button>
                                          </Form>
                                       </div>
                                    </Collapse>

                                    {/* DELETE BUTTON */}
                                    <Button
                                       onClick={() => deleteUser(user._id)}
                                       className='mx-2'
                                       variant="outline-danger"
                                    >
                                       Delete
                                    </Button>

                                 </td>
                              </tr>
                           );
                        })
                     ) : (
                        <tr>
                           <td colSpan="4">
                              <Alert variant="info">
                                 <Alert.Heading>No Users to show</Alert.Heading>
                              </Alert>
                           </td>
                        </tr>
                     )}
                  </tbody>
               </Table>
            </Container>
         </div>

         <Footer />
      </>
   )
}

export default UserInfo;