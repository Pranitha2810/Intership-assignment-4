import '../style.css';
import { useNavigate } from 'react-router-dom';
const CharacterCard = ({data})=>{
    const {id,name,image}=data;
    const navigate = useNavigate();
    function handleClick(){
        navigate(`/characters/${id}`);
    }
    return (
        <li onClick={handleClick} key={id} className="character-card">
            <img src={image} alt={name}/>
            <p>{name}</p>
        </li>
    )
}
export default CharacterCard;