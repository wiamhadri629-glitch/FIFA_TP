function Pasdecrement(props){
    return(
        <div>
             <p>Pas de decreement</p>
            <button onClick={() => props.changer(1)}>1</button>
            <button onClick={() => props.changer(2)}>2</button>
            <button onClick={() => props.changer(3)}>3</button>
            <button onClick={() => props.changer(4)}>4</button>
        </div>
    );
}
export default Pasdecrement;