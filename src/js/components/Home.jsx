import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const [colors, setColors] = useState("verde");
	return (
		<div className="text-center">
          <div className="semaforo">
           <div className={`luz verde ${colors==="verde"?"prender":""}`} onClick={() => setColors("verde")}>
		   </div>
		   <div className={`luz amarillo ${colors==="amarillo"?"prender":""}`} onClick={() => setColors("amarillo")}>
		   </div>
		   <div className={`luz rojo ${colors==="rojo"?"prender":""}`} onClick={() => setColors("rojo")}>
			</div>			
		  </div>
		</div>
	);
};

export default Home;