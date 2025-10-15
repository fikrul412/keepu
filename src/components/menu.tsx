import HeadMenu from "./headmenu"
import ContentMenu from "./contentmenu"

export default function Menu(){
    return(
        <div className="flex flex-col items-center w-full h-full justify-start overflow-hidden flex-grow">
            <HeadMenu /> 
            <ContentMenu /> 
        </div>
    )
}
