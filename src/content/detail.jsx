import logo from "../images/image.png";
function Detail (){
    return(
        <div className="detail">
            <img src={logo} alt="Logo" className="detail-img"/>
            <h2>Wiam El Hadri</h2>
            <hr />
            <p><strong>Student ID:</strong> 32100001</p>
            <p><strong>Class:</strong> 4</p>
            <p><strong>Section</strong> A</p>
            
        </div>

    );
}
export default Detail;