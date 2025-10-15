import mysql from "mysql2" ;

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "fahmi144",
    database: "toko"
});

db.connect((err) =>{
  if(err){
    console.error("error gagal : "+ err) ;
  }else{

  }
}) ;

export default db ;