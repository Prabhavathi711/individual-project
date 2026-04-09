import { toast } from "react-toastify";
import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Dropdown from 'react-bootstrap/Dropdown';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Footer from './FooterC'

const SignUp = () => {

   const [title, setTitle] = useState("Select User")

   const [user, setUser] = useState({
      name: "",
      email: "",
      password: "",
      phone: "",
      userType: "",
      work: ""
   })

   const handleChange = (e) => {
      setUser({
         ...user,
         [e.target.name]: e.target.value
      })
   }

   const handleTitle = (select) => {
      setTitle(select)
      setUser({
         ...user,
         userType: select,
         work: ""
      });
   }

   const handleSubmit = async (e) => {
      e.preventDefault()

      const updatedUser = {
         ...user,
         userType: title
      };

      axios.post("http://localhost:8000/SignUp", updatedUser)
         .then(() => {

            toast.success("Signup Successful ✅")   // ✅ SUCCESS NOTIFICATION

         })
         .catch((err) => {
            console.log(err)

            toast.error("Signup Failed ❌")   // ❌ ERROR NOTIFICATION
         })

      setUser({
         name: "",
         email: "",
         password: "",
         phone: "",
         userType: "",
         work: ""
      })

      setTitle("Select User")
   }

   return (
      <>
         <Navbar bg="dark" variant="dark">
            <Container>
               <Navbar.Brand>
                  ComplaintCare
               </Navbar.Brand>

               <ul className="navbar-nav">
                  <li className="nav-item">
                     <Link to="/" className="nav-link text-light">
                        Home
                     </Link>
                  </li>

                  <li className="nav-item">
                     <Link to="/signup" className="nav-link text-light">
                        SignUp
                     </Link>
                  </li>

                  <li className="nav-item">
                     <Link to="/login" className="nav-link text-light">
                        Login
                     </Link>
                  </li>
               </ul>
            </Container>
         </Navbar>

         <section className="container mt-5">
            <h3 className="text-center">Register</h3>

            <form onSubmit={handleSubmit}>

               <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={user.name}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
               />

               <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={user.email}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
               />

               <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={user.password}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
               />

               <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  value={user.phone}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
               />

               <Dropdown className="mb-3">
                  <Dropdown.Toggle variant="secondary">
                     {title}
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                     <Dropdown.Item onClick={() => handleTitle("Ordinary")}>
                        Ordinary
                     </Dropdown.Item>

                     <Dropdown.Item onClick={() => handleTitle("Admin")}>
                        Admin
                     </Dropdown.Item>

                     <Dropdown.Item onClick={() => handleTitle("Agent")}>
                        Agent
                     </Dropdown.Item>
                  </Dropdown.Menu>
               </Dropdown>

               {title === "Agent" && (
                  <select
                     name="work"
                     value={user.work}
                     onChange={handleChange}
                     className="form-control mb-3"
                     required
                  >
                     <option value="">-- Select Work --</option>
                     <option value="Plumber">Plumber</option>
                     <option value="Electrician">Electrician</option>
                     <option value="Carpenter">Carpenter</option>
                     <option value="Painter">Painter</option>
                     <option value="AC Technician">AC Technician</option>
                     <option value="Mechanic">Mechanic</option>
                     <option value="House Keeping">House Keeping</option>
                     <option value="Gardener">Gardener</option>
                     <option value="Driver">Driver</option>
                     <option value="Refrigerator Repair">Refrigerator Repair</option>
                     <option value="Washing Machine Repair">Washing Machine Repair</option>
                     <option value="TV Repair Technician">TV Repair Technician</option>
                     <option value="Water Purifier Technician">Water Purifier Technician</option>
                     <option value="House Cleaning Service">House Cleaning Service</option>
                     <option value="Bathroom Cleaning Specialist">Bathroom Cleaning Specialist</option>
                     <option value="Kitchen Cleaning Specialist">Kitchen Cleaning Specialist</option>
                     <option value="Pest Control Service">Pest Control Service</option>
                     <option value="Mason (Construction Repair)">Mason (Construction Repair)</option>
                     <option value="Tile Fixing Specialist">Tile Fixing Specialist</option>
                     <option value="Welder">Welder</option>
                     <option value="CCTV Installation Technician">CCTV Installation Technician</option>
                     <option value="Solar Panel Technician">Solar Panel Technician</option>
                     <option value="Inverter / UPS Technician">Inverter / UPS Technician</option>
                     <option value="Door Lock Repair Specialist">Door Lock Repair Specialist</option>
                     <option value="Sofa Repair & Polishing">Sofa Repair & Polishing</option>
                     <option value="Window Glass Repair">Window Glass Repair</option>
                     <option value="Drainage Cleaning Specialist">Drainage Cleaning Specialist</option>
                     <option value="Borewell / Motor Repair Technician">Borewell / Motor Repair Technician</option>
                     <option value="Other">Other</option>
                  </select>
               )}

               <button
                  className="btn btn-dark w-100"
                  type="submit">
                  Register
               </button>

            </form>
         </section>

         <Footer />
      </>
   )
}

export default SignUp

