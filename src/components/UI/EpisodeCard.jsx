import '../style.css';
const EpisodeCard = ({data})=>{
    const {id,name,air_date,episode,created} = data;
    return(
        <li key={id} className="episode-card">
            <p><strong>Name : </strong>{name}</p>
            <p><strong>Air_date : </strong>{air_date}</p>
            <p><strong>Episode : </strong>{episode}</p>
            <p><strong>Created : </strong>{created}</p>
        </li>
    )
}
export default EpisodeCard;