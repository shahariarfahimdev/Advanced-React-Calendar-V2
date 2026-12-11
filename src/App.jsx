import {
    HashRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import FullYear from "./advanceComponents/FullYear";
import BigMonth from "./advanceComponents/BigMonth";
import BigDay from "./advanceComponents/BigDay";

import "./App.css";

export default function App() {
    const today = new Date();

    return (
        <HashRouter>
            <Routes>

                <Route
                    path="/"
                    element={
                        <Navigate
                            to={`/FullYear/${today.getFullYear()}`}
                            replace
                        />
                    }
                />

                <Route
                    path="/FullYear"
                    element={<FullYear />}
                />

                <Route
                    path="/FullYear/:year"
                    element={<FullYear />}
                />

                <Route
                    path="/BigMonth"
                    element={<BigMonth />}
                />

                <Route
                    path="/BigMonth/:year/:month"
                    element={<BigMonth />}
                />

                <Route
                    path="/BigDay"
                    element={<BigDay />}
                />

                <Route
                    path="/BigDay/:year/:month/:day"
                    element={<BigDay />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </HashRouter>
    );
}