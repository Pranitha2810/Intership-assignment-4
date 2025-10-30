import Header from '../UI/Header.jsx';
import Footer from '../UI/Footer.jsx';
import { Outlet,useNavigation } from 'react-router-dom';
import LoadingState from './LoadingState.jsx';

const AppLayout = ()=>{
    const navigation = useNavigation();
    if(navigation==="Loading") return <LoadingState />
    return (
        <div className="layout">
            <Header />
            <Outlet />
            <Footer />
        </div>
    )
}
export default AppLayout;