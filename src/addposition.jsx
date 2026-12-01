import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ADD_POTION } from "../Redux/Actions";

function AddPotion() {

    const dispatch = useDispatch();

    const [name, setName] = useState("");
    const [category, setCategory] = useState("soin");
    const [rarity, setRarity] = useState("commune");
    const [price, setPrice] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name.trim() === "" || price === "" || Number(price) <= 0) {
            alert("Remplir tous les champs correctement !");
            return;
        }

        const newPotion = {
            id: Date.now(),
            name: name,
            category: category,
            rarity: rarity,
            price: Number(price),
            favorite: false
        };

        dispatch({
            type: ADD_POTION,
            payload: newPotion
        });

        setName("");
        setCategory("soin");
        setRarity("commune");
        setPrice("");
    };

    return (
        <div>
            <h3> Fabriquer une potion</h3>

            <form onSubmit={handleSubmit}>

                <label>Nom :</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex : Philtre de Brume"
                />

                <label>Catégorie :</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="soin">Soin</option>
                    <option value="magie">Magie</option>
                    <option value="protection">Protection</option>
                </select>

                <label>Rareté :</label>
                <select
                    value={rarity}
                    onChange={(e) => setRarity(e.target.value)}
                >
                    <option value="commune">Commune</option>
                    <option value="rare">Rare</option>
                    <option value="legendaire">Légendaire</option>
                </select>

                <label>Prix en pièces d'or :</label>
                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Ex : 75"
                />

                <button type="submit">
                    ✨ Fabriquer la potion
                </button>

            </form>
        </div>
    );
}

export default AddPotion;