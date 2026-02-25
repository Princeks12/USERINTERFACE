import Navbar from "./Navbar";
import Page1content from "./Page1content";
function Section1(props){
    return(
        < div className="h-screen w-full ">
        <Navbar></Navbar>
        <Page1content users={props.users}></Page1content>
        </div>
    )
}export default Section1;