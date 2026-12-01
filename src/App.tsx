import { Suspense, lazy } from "react";
import { Layout } from "./components/layout/Layout";
import { ScrollWorld } from "./components/scroll-world/ScrollWorld";
import { FAQ } from "./components/sections/FAQ";

const About = lazy(() => import("./components/sections/About").then(m => ({ default: m.About })));
const Contact = lazy(() => import("./components/sections/Contact").then(m => ({ default: m.Contact })));

function App() {
    return (
        <Layout>
            <ScrollWorld />
            <Suspense fallback={<div className="h-20" />}>
                <About />
                <FAQ />
                <Contact />
            </Suspense>
        </Layout>
    );
}

export default App;
