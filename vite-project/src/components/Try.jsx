export function Try(props)
{

const {color}=props;
const {name}=props;
const large="xx-large"

    return(
        <try>
         <h1>hello!</h1>
         
         <h2 style={{backgroundColor:color,fontSize:large}}>{name}</h2>
           
        </try>
    )
}
