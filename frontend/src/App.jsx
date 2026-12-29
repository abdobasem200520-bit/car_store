import { BrowserRouter } from "react-router-dom";
import Appruot from "./route/Appruot";
import Footer from "./component/Footer";


export default function App() {
    return (
        <>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
                <div className="min-h-screen flex flex-col">
                    <div className="flex-1">
                        <Appruot />
                    </div>
                    <Footer />
                </div>

            </BrowserRouter>
        </>
    )
}
