import { useState } from "react";

import { useDispatch } from "react-redux";

import { setBudget } from "../Redux/ActionsCreators";

function BudgetForm() {

    const [budget, setBudgetValue] = useState("");

    const dispatch = useDispatch();

    function handleSubmit(e) {

        e.preventDefault();

        dispatch(setBudget(Number(budget)));

        setBudgetValue("");

    }

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="number"
                placeholder="Donner votre budget"
                value={budget}
                onChange={(e) => setBudgetValue(e.target.value)}
            />

            <button type="submit">
                Ajouter Budget
            </button>

        </form>

    );

}

export default BudgetForm;