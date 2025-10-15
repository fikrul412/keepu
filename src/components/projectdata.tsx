type ProjectDataType = {
    title: string,
    progres: number
    description: string
};

async function getNotesOverview(){
    try{
        const res = await fetch('http://localhost:3000/api/get/overview-notes')
        const ProjectDB:ProjectDataType[] = await res.json()
        return ProjectDB
    }
    catch(e){
        console.error(e)
    }
}
export {getNotesOverview};
export type {ProjectDataType};