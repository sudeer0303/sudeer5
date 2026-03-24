import React from "react";
import Childs from "./Childs";
import "./App.css";

function App(){

return(

<div className="container">

<h1>Employee Details</h1>

<Childs name="Sudeer" email="sudeer@gmail.com" role="Developer" />
<Childs name="Arun" email="arun@gmail.com" role="Tester" />
<Childs name="Priya" email="priya@gmail.com" role="Designer" />
<Childs name="Karthik" email="karthik@gmail.com" role="Manager" />
<Childs name="Meena" email="meena@gmail.com" role="HR" />

</div>

)

}

export default App;