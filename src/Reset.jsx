export default function Reset({count, setCount}){
    
    const handleReset = () =>{
        setCount(count=0); 
    }
    return(
        <div>
            <button onClick={handleReset}>Reset</button>
        </div>
    )
}