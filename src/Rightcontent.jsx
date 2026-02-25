import Rightcard from "./Rightcard";

function Rightcontent(props){
    return(
        <div className=" flex p-4 h-full w-2/3 flex-nowrap gap-2 overflow-x-auto   rounded-4xl">
           {props.users.map(function(ele){
             return <Rightcard users={ele.img}></Rightcard>
           })}  
        </div>
    )
}export default Rightcontent;