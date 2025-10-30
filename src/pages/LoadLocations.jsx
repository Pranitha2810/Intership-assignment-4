export async function loadLocations(){
    try{
        const res = await fetch("https://rickandmortyapi.com/api/location");
        const data = res.json();
        return data;
    }
    catch(error)
    {
        console.log(error.message);
    }
}