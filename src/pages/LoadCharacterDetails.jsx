export async function loadCharacterDetails ({params}){
    try{
        const id = params.id;
        const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
        const data = res.json();
        return data;
    }
    catch(error)
    {
        console.log(error.message);
    }
}