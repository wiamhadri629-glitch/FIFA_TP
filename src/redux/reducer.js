import {
    ADD_POTION,
    DELETE_POTION,
    TOGGLE_FAVORITE,
    RESET_POTION
} from "./Actions";

const initialState = [
    {
        id: 1,
        name: "Potion de Soin Mineur",
        category: "soin",
        rarity: "commune",
        price: 50,
        favorite: true
    },
    {
        id: 2,
        name: "Élixir de Vision Arcane",
        category: "magie",
        rarity: "rare",
        price: 180,
        favorite: false
    },
    {
        id: 3,
        name: "Bouclier d'Astralée",
        category: "protection",
        rarity: "legendaire",
        price: 420,
        favorite: true
    }
];

const Reducer = (state = initialState, action) => {
    switch (action.type) {

        case ADD_POTION:
            return [...state, action.payload];

        case DELETE_POTION:
            return state.filter(
                potion => potion.id !== action.payload
            );

        case TOGGLE_FAVORITE:
            return state.map(potion =>
                potion.id === action.payload
                    ? { ...potion, favorite: !potion.favorite }
                    : potion
            );

        case RESET_POTION:
            return initialState;

        default:
            return state;
    }
};

export default Reducer;

import {
    ADD_POTION,
    DELETE_POTION,
    TOGGLE_FAVORITE,
    RESET_POTION
} from "./Actions";

const initialState = [
    {
        id: 1,
        name: "Potion de Soin Mineur",
        category: "soin",
        rarity: "commune",
        price: 50,
        favorite: true
    },
    {
        id: 2,
        name: "Élixir de Vision Arcane",
        category: "magie",
        rarity: "rare",
        price: 180,
        favorite: false
    },
    {
        id: 3,
        name: "Bouclier d'Astralée",
        category: "protection",
        rarity: "legendaire",
        price: 420,
        favorite: true
    }
];

const Reducer = (state = initialState, action) => {
    switch (action.type) {

        case ADD_POTION:
            return [...state, action.payload];

        case DELETE_POTION:
            return state.filter(
                potion => potion.id !== action.payload
            );

        case TOGGLE_FAVORITE:
            return state.map(potion =>
                potion.id === action.payload
                    ? { ...potion, favorite: !potion.favorite }
                    : potion
            );

        case RESET_POTION:
            return initialState;

        default:
            return state;
    }
};

export default Reducer;