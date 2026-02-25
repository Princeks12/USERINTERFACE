import RightcardContent from "./RightcardContent";

function Rightcard(props){
    return(
        <div className="h-full w-60  shrink-0 overflow-hidden relative bg-red-200 rounded-4xl">
            <img className="h-full w-full object-cover" src={props.users}/>
           <RightcardContent></RightcardContent>
           
        </div>
    )
}export default Rightcard;