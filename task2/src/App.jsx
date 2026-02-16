import CategoryPage from "./pages/CategoryPage";
import ViewFood from "./pages/viewFood";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import NavBar from "./NavBar";


function App() {

    return (
        <BrowserRouter>
            <NavBar/>
            <Routes>
                <Route path="/" index={true} element={<CategoryPage/>}/>
                <Route path='/meals/:category' element={<ViewFood />} /> 
            </Routes>
        </BrowserRouter>

    );

}

export default App;
