import "./App.css";
import Button3 from "./Component/Button";
import { colors } from "./Component/Colors";
import Heading from "./Component/Heading";
import React, {useState} from 'react';

function App() {
  const[count , setCount] = useState(0)
  
  return (
    <div className="App">
      <Heading />
      <div style={{ fontSize: "40px"}}>
        <span>{count}</span>
      </div>
      <div
        style={{
          display: "inline-block",
          justifyContent:'center',
          flexDirection:'row',
          gap:'10px',
          borderStyle: "solid",
          borderWidth: "2px",
          padding: "18px",
          margin: "10px",
          
        }}
      >
        <div>
          <Button3
          color={colors.green}
          text={"Increment"}
          action={() => {
            setCount (prevCount=> prevCount+1);

            
          }}
        />

        </div>
        <div>
          <Button3
          text={"Reset"}
          color={'yellow'}
          action={() => {
            console.log("Reset");
            setCount(0);
            
          }}
        />

        </div>
        <div >
          <Button3
          text={"Decrement"}
          action={() => {
            console.log("Decrement");
            setCount (prevCount=> prevCount-1);
            
          }}
        />

        </div>
        
      </div>
    </div>
  );

  
}

export default App;
