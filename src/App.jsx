import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import AppLayout from './components/Layout/AppLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import CharactersPage from './pages/CharactersPage.jsx';
import LocationsPage from './pages/LocationsPage.jsx';
import EpisodesPage from './pages/EpisodesPage.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import CharacterDetailsPage from './pages/CharacterDetailsPage.jsx';
import { loadCharacters } from './pages/LoadCharacters.jsx';
import { loadLocations } from './pages/LoadLocations.jsx';
import { loadEpisodes } from './pages/LoadEpisodes.jsx';
import { loadCharacterDetails } from './pages/LoadCharacterDetails.jsx';

const App = ()=>{
  const router = createBrowserRouter([
    {
      path : "/",
      element : <AppLayout />,
      errorElement : <ErrorPage />,
      children : [
        {
          path : "/",
          element : <HomePage />
        },
        {
          path : "/characters",
          element : <CharactersPage />,
          loader : loadCharacters
        },
        {
          path : "/locations",
          element : <LocationsPage />,
          loader : loadLocations
        },
        {
          path : "/episodes",
          element : <EpisodesPage />,
          loader : loadEpisodes
        },
        {
          path : "/characters/:id",
          element : <CharacterDetailsPage />,
          loader : loadCharacterDetails
        }
      ]
    }
  ])
  return(
    <RouterProvider router={router}/>
  )
}
export default App;