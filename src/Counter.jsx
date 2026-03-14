export default function Counter({count, setCount}){
    
    const handleCountIncrease = () =>{
        const updateCount = count + 1;
        setCount(updateCount); 
    }
    return(
        <div>
            <button onClick={handleCountIncrease}>Add</button>
        </div>
    )
}