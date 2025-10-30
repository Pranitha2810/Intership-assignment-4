import { useLoaderData } from 'react-router-dom';
import CharacterCard from '../components/UI/CharacterCard.jsx';
import '../index.css';
const CharactersPage = ()=>{
    const charactersData = useLoaderData();
    console.log(charactersData);
    return(
        <div>
            <ul className="characters">
                {
                    charactersData.results.map((item)=>{
                        return <CharacterCard key={item.id} data={item}/>
                    })
                }
            </ul>
        </div>
    )
}
export default CharactersPage;