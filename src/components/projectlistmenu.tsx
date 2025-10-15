import Project from "./project"
// import { ProjectData } from "./projectdata";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import type { ProjectDataType } from "./projectdata";

// Need Project Data to Map
export default function ProjectListMenu(props:any) {
    const [keyword, setKeyword] = useState('');
    const firstRender = useRef(true);
    const lastData = useRef(props.data);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false; 
            lastData.current = props.data;
            return;
        }
        if (props.data === lastData.current) {
            return; 
        }
        fetch('http://localhost:3000/api/get/search')
            .then(res => {
                console.log(res)
                return res.text()
            }).then( text => {
                console.log(typeof(text))
                setKeyword(text)
            })
    },[props.data])

    return (
            <div className="overflow-y-auto px-8 pt-5 flex-grow ">
                {props.projectdata.map((data:ProjectDataType, i:number) =>
                    <Project data = {data} key = {i} keyword = {keyword} />
            )}
             <div className="h-18  w-full my-2 flex items-center px-2 "></div>
            </div>
    );
}
