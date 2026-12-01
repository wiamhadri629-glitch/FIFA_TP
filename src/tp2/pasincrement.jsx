function Pasincrement(props){
    return(
        <div>
            <p>Pas d'incrementation</p>
            <button onClick={() => props.changer(1)}>1</button>
            <button onClick={() => props.changer(2)}>2</button>
            <button onClick={() => props.changer(3)}>3</button>
            <button onClick={() => props.changer(4)}>4</button>
        </div>
    );
}
export default Pasincrement;