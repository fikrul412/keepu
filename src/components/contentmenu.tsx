import ToolbarContentMenu from "./toolbarcontentmenu"
import ProjectListMenu from "./projectlistmenu"
import { useState } from "react";
import { useEffect } from "react";
import AddMenu from "./addmenu";
import { getNotesOverview, type ProjectDataType } from "./projectdata";

export default function ContentMenu() {
    const [update, setUpdate] = useState(1)
    const [render, setRender] = useState(1)
    const [addMenu, setAddMenu] = useState(false)
    const [initNotes, setInitNotes] = useState<ProjectDataType[]|undefined>([])
    useEffect(()=>{
        getNotesOverview()
            .then((res) =>{
                    setInitNotes(res)
                })
            .catch(e => {
                    console.error(e)
                })
        },[render])
    useEffect(()=>{
        console.log("Add Menu State:" + addMenu)
    }, [addMenu])
    return (
        <div className="flex flex-col w-full flex-grow min-h-full">
            <ToolbarContentMenu data = {update} func = {setUpdate} addState = {addMenu} addStateFunc = {setAddMenu}/>  
            <ProjectListMenu data = {update} func = {setUpdate} projectdata = {initNotes} />
            {addMenu ? (<AddMenu addState = {addMenu} addStateFunc = {setAddMenu} render = {render} setRender = {setRender} />) :(<></>)}
        </div>
    );
}

