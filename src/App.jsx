import React, { useEffect, useState } from 'react';
import './App.css';
import { BACKENDURL, callApi } from './lib';

const App = () => {
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [fid, setFid] = useState("");
  const [facultyData, setFacultyData] = useState([]);
  const [savePopup, setSavePopup] = useState(false);
  const IMGURL = import.meta.env.BASE_URL;

  useEffect(()=>{
    callApi("GET", BACKENDURL + "faculty/read", "", readResponse);
  }, []);

  function readResponse(data){
    setFacultyData(JSON.parse(data));
  }

  function saveData(){
    if(name.trim() === "")
    {
      alert("Enter Name");
      return;
    }
    if(dept.trim() === "")
    {
      alert("Enter Department");
      return;
    }
    let data = JSON.stringify({
      fname: name,
      dept: dept
    });
    callApi("POST", BACKENDURL + "faculty/save", data, saveResponse);
  }

  function saveResponse(data){
    alert(data);
  }

  function showSaveData(){
    setName("");
    setDept("");
    setFid("");
    setSavePopup(true);
  }
  
  function closeSaveData(){
    setSavePopup(false);
  }

  function deleteData(fid){
    let res = confirm("Do you want to delete?");
    if(!res)
      return;

    callApi("DELETE", BACKENDURL + "faculty/delete/" + fid, "", deleteResponse);
  }

  function deleteResponse(data){
    alert(data);
  }

  function editData(fid){
    callApi("GET", BACKENDURL + "faculty/read/" + fid, "", editResponse);
  }

  function editResponse(data){
    let rdata = JSON.parse(data);
    setFid(rdata.fid);
    setName(rdata.fname);
    setDept(rdata.dept);
    setSavePopup(true);
  }

  function updateData(){
    if(name.trim() === ""){
      alert("Enter Faculty Name?");
      return;
    }
    if(dept.trim() === "")
    {
      alert("Enter Department?")
      return;
    }
    let data = JSON.stringify({
      fid: fid,
      fname: name,
      dept: dept
    });
    callApi("PUT", BACKENDURL + "faculty/update", data, updateResponse);
  }

  function updateResponse(data){
    alert(data);
  }

  return (
    <div className='app'>
      {savePopup && 
      <div className='overlay'>
        <div className='panel'>
          <label onClick={()=>closeSaveData()}>&times;</label>
          <h3>Faculty Details</h3>
          <legend>Faculty Name*</legend>
          <input type='text' placeholder='Enter Name' name='name' value={name} onChange={(e)=>setName(e.target.value)} /> 
          <legend>Department*</legend>
          <input type='text' placeholder='Enter Department' name='dept' value={dept} onChange={(e)=>setDept(e.target.value)} />
          <button onClick={()=>saveData()} style={{'display':(fid === "" ? "" : "none")}}>Save</button>
          <button onClick={()=>updateData()} style={{'display': (fid === "" ? "none" : "")}} >Update</button>
        </div>
      </div>
      }

      <div className='header'>Faculty Details</div>
      <div className='section'>
        <table>
          <thead>
            <tr>
              <th style={{'width': '50px'}}>FID</th>
              <th style={{'width': '300px'}}>Faculty Name</th>
              <th style={{'width': '100px'}}>Department</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {facultyData.map((ele)=>(
              <tr>
                <td style={{'text-align': 'center'}}>{ele.fid}</td>
                <td>{ele.fname}</td>
                <td style={{'text-align': 'center'}}>{ele.dept}</td>
                <td>
                  <img src={IMGURL + "edit.png"} alt='' style={{'width': '16px', 'cursor':'pointer'}} onClick={()=>editData(ele.fid)} />
                  <img src={IMGURL + "bin.png"} alt='' style={{'width': '16px', 'cursor':'pointer'}} onClick={()=>deleteData(ele.fid)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className='footer'>
        <button onClick={()=>showSaveData()}>Add New</button>
        <label>Copyright @ 2026. All rights reserved.</label>
      </div>
    </div>
  );
}

export default App;
