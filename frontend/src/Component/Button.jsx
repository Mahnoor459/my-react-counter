import react from 'react'
import { colors } from './Colors';

function Button3({text, action,color='red'}){
    return (
        <button style ={{backgroundColor:color}} onClick={action}> {text}</button>
        
      
    );
}

export default Button3;