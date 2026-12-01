function Rechercheinput(props){
    return(
        <div>
            <form onSubmit={(e) => e.preventDefault()}>
                <input type="text" value={recherche} onChange={(e)=> props.setRecherch(e.target.value)}/>
                <button type="submit">Rechercher</button>
            </form>

        </div>
    );
}
export default Rechercheinput;