import { folder } from "../../constants.js";
import {File} from "./File";
export const FileStructure = () => {
  return (
    <div className="structure">
        <File folder={folder}/>
    </div>
  );
};
