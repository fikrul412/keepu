///api/not-really-important/search
import { getNotesOverview } from "./projectdata";
import { useState } from "react";
export default function ToolbarContentMenu(props:any) {
    // Di sini kita bakal kirim data ke API nya baut yang ada di dalam search
    const addMenu = props.addState
    const setAddMenu = props.addStateFunc
    const [search, setSearch] = useState('')
    console.log(props)
    function changeSearch(e : any){
        setSearch(e.target.value)
    }
    function updateAPI(){
        fetch('http://localhost:3000/api/search', {
                method : 'POST',
                headers : {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body : JSON.stringify({search:search}) 
            }).then(res => {
                return res.text()
            }).then((e) => {
                console.log(e)
            }).catch(e =>{
                console.error(e)
            })
            props.func(props.data + 1)
    }
    
    return (
    <div className="h-14 w-full items-center flex justify-center pr-3 mb-3">
        <form className="w-full pl-5" id='input-search' onSubmit={function (e) {
            e.preventDefault()
            updateAPI()
        }}>
            <input className="focus:outline-none focus:ring-0 px-3 h-10 w-full border-2 border-secondary-2 text-secondary-1"
            type="text" id="searchBar" onChange={e => {changeSearch(e)}} value={search} onKeyDown={e => {changeSearch(e)}}/>
        </form>
        <button type="button" onClick={updateAPI}
        className="flex items-center justify-center size-10 bg-secondary-1 ml-3 mr-3 hover:opacity-80 cursor-pointer flex-shrink-0">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="text-accent-1 size-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
            </svg>
        </button>
        <button type="button" className="flex items-center justify-center size-10 bg-secondary-1 mr-3 hover:opacity-80 cursor-pointer flex-shrink-0">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="text-accent-1 size-6"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
                />
            </svg>
        </button>
        <button type="button" onClick={() => {setAddMenu(!addMenu)}}
        className="flex items-center justify-center h-10 w-15 bg-secondary-1 hover:opacity-80 cursor-pointer flex-shrink-0 text-accent-1 font-bold text-xl">
            作成
        </button>
     </div>
    );
}
