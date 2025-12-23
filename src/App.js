import ReactDOM from "react-dom/client";
import {FileStructure} from "./components/FileStructure";
const App=()=>{
    return <div>
        <FileStructure/>
    </div>
}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>)