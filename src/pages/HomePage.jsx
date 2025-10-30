import '../index.css'
const HomePage = ()=>{
    return (
        <div className="home">
            <div className="home-container">
                <h2>Welcome to Rickopedia</h2>
                <p>Explore the vast multiverse of Rick and Morty!
                   Rickopedia lets you browse detailed information
                   about every character, location, and episode from 
                   the hit TV show.Built using React Router, this app
                   allows smooth navigation between pages without reloading
                — and all data is fetched live from the Rick and Morty API.
                </p>
                <img src="https://rickandmortyapi.com/api/character/avatar/1.jpeg" alt="image"/>
            
            </div>
        </div>
    )
}
export default HomePage;