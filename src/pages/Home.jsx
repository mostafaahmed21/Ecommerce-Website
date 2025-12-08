
import Footer from "../components/Footer";
import NavBar from "../components/Navbar";
import Main from '../components/main'
import Products from "../components/products";

function Home() {
    return(
        <>
            <NavBar />
            <Main/>
            <Products />
            <Footer />
        </>
    )
}

export default Home