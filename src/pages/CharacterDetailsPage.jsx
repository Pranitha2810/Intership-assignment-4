import { useLoaderData,Link } from 'react-router-dom';
const CharacterDetailsPage = ()=>{
    const char = useLoaderData();
    return(
        <div style={{ textAlign: "center" , height : "69vh" , marginTop : "80px"}}>
            <img src={char.image} alt={char.name} style={{ width: 200, borderRadius: "50%" }} />
            <h2>{char.name}</h2>
            <p>Status: {char.status}</p>
            <p>Species: {char.species}</p>
            <p>Gender: {char.gender}</p>
            <p>Origin: {char.origin.name}</p>
            <p>Location: {char.location.name}</p>
            <Link to="/characters">Back</Link>
        </div>
    )
}
export default CharacterDetailsPage;