import { useLoaderData } from 'react-router-dom';
import LocationCard from '../components/UI/LocationCard.jsx';
import '../index.css';
const LocationsPage = ()=>{
    const LocationsData = useLoaderData();
    console.log(LocationsData);
    return (
        <div>
            <ul className="locations">
                {
                    LocationsData.results.map((item)=>{
                        return <LocationCard key={item.id} data={item} />
                    })
                }
            </ul>
        </div>
    )
}
export default LocationsPage;