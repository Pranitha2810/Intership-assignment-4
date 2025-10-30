import { useLoaderData } from 'react-router-dom';
import EpisodeCard from '../components/UI/EpisodeCard.jsx';
import '../index.css';

const EpisodesPage = ()=>{
    const episodesData = useLoaderData();
    console.log(episodesData);
    return (
        <div>
            <ul className="episodes">
                {
                    episodesData.results.map((item)=>{
                        return <EpisodeCard key={item.id} data={item}/>
                    })
                }
            </ul>
        </div>
    )
}
export default EpisodesPage;