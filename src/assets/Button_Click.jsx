import React from "react";
 function Button_Click({data}){

    const handleClick=()=>{
        alert(`Incident${data.id} clicked`);

    };

return (
    <div style={{
        border: "1px solid #e8ce0cff",
        padding :"20px",
        margin :"10px, 0px",
        borderRadius:"10px"
       

    }}>
<h3>ID: {data.id}</h3>
      <p>Priority: {data.priority}</p>
      <p>Severity: {data.severity}</p>
      <p>Status: {data.status}</p>
      <button onClick={handleClick}>Show Alert</button>
    </div>

);



 }
 export default Button_Click
