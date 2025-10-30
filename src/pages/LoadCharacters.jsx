export async function loadCharacters(){
    try{
          const res = await fetch("https://rickandmortyapi.com/api/character");
          const data = res.json();
          return data;
    }
    catch(err){
        console.log(err.message);
    }
}