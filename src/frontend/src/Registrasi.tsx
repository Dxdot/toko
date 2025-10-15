import { useState } from "react";

function Registrasi(){
  const[cUsername, setUsername] = useState("") ;
  const[cPassword, setPassword] = useState("") ;
  const[cFullName, setFullName] = useState("") ;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() ;

    const res = await fetch("http://192.168.1.10:3000/register", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        cUsername,cPassword,cFullName
      })
    }) ;


    //const data = await res.json() ;
  }

  return(
    <>
      <form onSubmit={handleSubmit}>
        <h1>Form Registrasi</h1>

        <input type="text" placeholder="Isi Username" value={cUsername}  onChange={(e) => setUsername(e.target.value)}></input>
        <br />
        <input type="password" placeholder="Isi Password" value={cPassword}  onChange={(e) => setPassword(e.target.value)}></input>
        <br />
        <input type="text" placeholder="Isi Nama" value={cFullName}  onChange={(e) => setFullName(e.target.value)}></input>
        <br />
        <button type="submit">Save</button>
      </form>
    </>
  )
}

export default Registrasi ;