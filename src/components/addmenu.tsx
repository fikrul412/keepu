// import {ProjectData} from "./projectdata"
import { useState } from "react"
import { getNotesOverview, type ProjectDataType } from "./projectdata";

export default function AddMenu(props:any){
    const [newTitle, setNewTitle] = useState("");
    const [newDescription, setNewDescription] = useState("");
    const addMenu = props.addState
    const setAddMenu = props.addStateFunc
    return(
        <div className="w-full h-full fixed ">
             <div className="mx-auto h-123 w-110 relative">
                <button className="hover:opacity-80 cursor-pointer absolute size-4 bg-secondary-1 ml-[5px] mt-[5px]" onClick={() => {setAddMenu(!addMenu)}}></button>
                <div className="mx-auto h-full w-full bg-accent-1 mt-10 flex flex-col px-10 py-10 rounded-xs">
                    <form onSubmit={function (e) {e.preventDefault()}}>
                        <label className="block text-secondary-1 text-3xl font-black hover:opacity-95 mb-1">タイトル</label>
                        <input onChange = {(e)=>{
                            setNewTitle(e.target.value)
                        }} value = {newTitle} id = 'new-project-title' className="block focus:outline-none focus:ring-0 px-3 h-10 w-full border-2 border-secondary-1 text-secondary-1 mb-7" type="text"  />
                        <label className="block text-secondary-1 text-3xl font-black hover:opacity-95 mb-1">説明</label>
                        <textarea onChange = {(e)=>{
                            setNewDescription(e.target.value)
                        }} value = {newDescription} id = 'new-project-description' className="block focus:outline-none focus:ring-0 p-3 h-48 w-full border-2 border-secondary-1 text-secondary-1 mb-7"  />
                        <button 
                        onClick={async function(){
                            const newData : ProjectDataType = {
                                title : newTitle,
                                progres : 0,
                                description : newDescription
                            }
                            const res = await fetch('http://localhost:3000/api/post/overview-notes', {
                                                method : 'POST',
                                                headers : {
                                                    'Accept': 'application/json',
                                                    'Content-Type': 'application/json'
                                                },
                                                body : JSON.stringify(newData)
                            })
                            const callBack = await res.json()
                            console.log(callBack)
                            await props.setRender(!props.render)
                            await setAddMenu(!addMenu)
                            
                            }
                        }
                    /*TO DO : ADD API TO UPDATE DATABASES*/
                        className="block mx-auto items-center justify-center h-10 w-22 bg-secondary-1 hover:opacity-80 cursor-pointer flex-shrink-0 text-accent-1 font-bold text-xl">登録</button>
                    </form>
            </div>
             </div>
            
        </div>
    )
}

