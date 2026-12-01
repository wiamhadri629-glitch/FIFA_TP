import { useState } from "react";

import { useDispatch } from "react-redux";

import { addExpense } from "../Redux/ActionsCreators";

function ExpenseForm() {

    const [title, setTitle] = useState("");

    const [amount, setAmount] = useState("");

    const dispatch = useDispatch();

    function handleSubmit(e) {

        e.preventDefault();

        const expense = {
            id: Date.now(),
            title: title,
            amount: Number(amount)
        };

        dispatch(addExpense(expense));

        setTitle("");
        setAmount("");

    }

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Titre de dépense"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="number"
                placeholder="Montant"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <button type="submit">
                Ajouter dépense
            </button>

        </form>

    );

}

export default ExpenseForm;