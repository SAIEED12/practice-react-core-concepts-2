export default function Decrease({count,setCount}){
    const handleCountDecrease = () =>{
        const updateCount = count - 1;
        setCount(updateCount); 
        if(updateCount<0){
            setCount(count=0)
        }
    }
    return(
        <div>
            <button onClick={handleCountDecrease}>Decrease</button>
        </div>
    )
}