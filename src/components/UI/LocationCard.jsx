import '../style.css';
const LocationCard = ({data})=>{
    const {id,name,type,created}=data;
    return (
        <li key={id} className="location-card"> 
            <p><strong style={{color:"#000"}}>Name :</strong> {name}</p>
            <p><strong style={{color:"#000"}}>Type :</strong> {type}</p>
            <p><strong style={{color:"#000"}}>Created :</strong> {created}</p>
        </li>
    )
}
export default LocationCard;