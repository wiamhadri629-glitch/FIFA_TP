import React from "react";
import { useDispatch } from "react-redux";
import {
    DELETE_POTION,
    TOGGLE_FAVORITE
} from "../Redux/Actions";

function PotionCard({ potion }) {

    const dispatch = useDispatch();

    const supprimer = () => {
        dispatch({
            type: DELETE_POTION,
            payload: potion.id
        });
    };

    const favorite = () => {
        dispatch({
            type: TOGGLE_FAVORITE,
            payload: potion.id
        });
    };

    return (
        <div>
            <button onClick={favorite}>
                {potion.favorite ? "⭐" : "☆"}
            </button>

            <h3>{potion.name}</h3>

            <p>Catégorie : {potion.category}</p>

            <p>Rareté : {potion.rarity}</p>

            <h3>{potion.price} po</h3>

            <button onClick={supprimer}>
                ❌ Supprimer
            </button>
        </div>
    );
}

export default PotionCard;