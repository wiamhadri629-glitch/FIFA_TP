import { useEffect } from "react";
function User() {
    useEffect (() => {
        console.log("Bonour Wiam");
    }, [])
    return <h1>Welcome</h1>
}
export default User;
