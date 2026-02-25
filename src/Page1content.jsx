import Leftcontent from "./leftcontent";
import Rightcontent from "./Rightcontent";

function Page1content(props){
    return(
        <div className="flex justify-between items-center h-[90vh]  py-10 px-18 gap-10                                                                                                                    ">
        <Leftcontent></Leftcontent>
        <Rightcontent users={props.users}></Rightcontent>
        </div>
    )
}export default Page1content;