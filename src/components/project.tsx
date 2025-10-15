export default function Project(props:any){
    const key = props.keyword.trim().toLowerCase();  // FIX
    const title = props.data.ProjectName.toLowerCase();
    console.log(props.data.Progress)
    return (
        title.includes(key) || key === ""? 
        <div className="h-16 w-full bg-secondary-2 my-2 flex items-center px-2 ">
            {/* bagian bar*/}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-15 text-secondary-1 hover:opacity-80 cursor-pointer">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>

            {/* bagian title */}
            <div className="ml-5 text-3xl text-primary-1 w-full select-none"> {props.data.ProjectName}</div>
            
            {/* bagian progres */}
            <div className="w-18 h-12 flex-shrink-0 mx-2 flex flex-col items-center justify-center">
                <div className="w-15 h-8 bg-accent-1 flex items-center justify-center text-secondary-1 font-bold text-xl select-none"> {props.data.Progress}% </div>
                <div className="w-15 h-2 mt-1 bg-accent-1 flex">
                    <div className={`h-full bg-secondary-1`} style={{width:`${props.data.Progress}%`}}> </div>
                </div>
            </div>

            {/* bagian tombol info*/}
            <button className="bg-secondary-1 size-12 flex-shrink-0 flex items-center justify-center rounded-xs hover:opacity-80 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 text-secondary-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                </svg>
            </button>
        </div> : <></>
    )
}