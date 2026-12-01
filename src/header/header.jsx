import logo from "../images/image.png";
function Header(){
    return(
        <header>
            <img src={logo} alt="Logo"  style={{ width: "100px", height: "100px" }}/>
            <h1>Mon application</h1>
        </header>
       
    );
}
export default Header; 