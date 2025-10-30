export async function loadEpisodes(){
    try{
        const res = await fetch("https://rickandmortyapi.com/api/episode");
        const data = res.json();
        return data;
    }catch(error){
        console.log(error.message);
    }
}