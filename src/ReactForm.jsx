import React, { useState } from "react";

const ReactForm = () => {

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: "",
        phone: "",
    });
    
    const handleSubmit = (e)=> {

      e.preventDefault();

      const allUsers = JSON.parse(localStorage.getItem('users')) || [];

      allUsers.push(formData);

      localStorage.setItem('users', JSON.stringify(allUsers));


      setFormData({

        name: "",
        email: "",
        password: "",
        phone: "",

      });

    }

    const handleReset = (e)=> {

      setFormData({

        name: "",
        email: "",
        password: "",
        phone: "",

      });
      
    }

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>User Form</h1>

        <input type="text" placeholder="Enter Name" value={formData.name} onChange={(e)=> setFormData({
          ...formData,
          name: e.target.value,
        })} />

        <input type="email" placeholder="Enter Email" value={formData.email} onChange={(e)=> setFormData({
          ...formData,
          email: e.target.value,
        })} />

        <input type="password" placeholder="Enter Password" value={formData.password} onChange={(e)=> setFormData({
          ...formData,
          password: e.target.value,
        })} />

        <input type="text" placeholder="Enter Phone" value={formData.phone} onChange={(e)=> setFormData({
          ...formData,
          phone: e.target.value
        })} />

        <div className="btns">
          <button type="submit">Submit</button>
          <button type="reset" onClick={handleReset}>Reset</button>
        </div>
      </form>
    </div>
  );
};

export default ReactForm;