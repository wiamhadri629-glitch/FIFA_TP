import { useState } from "react";
function Favoritemovies(){
    const [moviename, setMoviename] = useState("");
    const [movies, setMovies] = useState(["Inception", "Interstellar", "The Dark Knight"]);

    function AjouterFilm(e){
        e.preventDefault();
        if (moviename.trim() !== ""){
            setMovies([...movies,moviename ]);
            setMoviename("");
        }
    }

    function SupprimerFilm(movieSupprimer){
        setMovies(
            movies.filter(
                (movie)=> movie !== movieSupprimer
            )
        );
    }
    return(
        <div>
            <input type="text" value={moviename} onChange={(e) => setMoviename(e.target.value)}/>
            <button onClick= {() => AjouterFilm()}>Ajouter</button>
            <button onClick = {() =>SupprimerFilm(movie)}>Supprimer</button>
            {movies.map((movie, index => (
                <div key={index}>
                    {movie}
                <div/>
            ));

            {movies.length() === "" ? (
                <p>"Votre liste de favoris est vide</p>
            ) : null
            }


        </div>
    )
}
export default Favoritemovies;