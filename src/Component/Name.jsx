import { useState } from "react";

export const Name = ({names, desc}) => {
console.log(names);

const [para, usePara] = useState("");
return(
    <>
    {
        names.map((city,i) => (
            <>
            <h1>{city}</h1>

            {
               i==para-1 && para ? <p>{desc[para-1]}</p> : ""
                
            }

            <button onClick={() => usePara(i+1)}>View Details</button>
            </>

            //if multiple code writing in one function then we have to use one more fragment inside the function <> </>
        ))
    }
    
    
    
    </>
);
}