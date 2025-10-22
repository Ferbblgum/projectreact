import { useContext } from "react";
import { AppContext } from "../../../AppContext/AppContext";
function CopyRight() {
    const{copyRight} = useContext(AppContext);
    return ( <p>{copyRight}</p> );
}

export default CopyRight;