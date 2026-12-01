import { useSelector } from "react-redux";

function SummaryCards() {

    const budget = useSelector(state => state.budget.budget);

    const expenses = useSelector(state => state.expenses.expenses);

    const totalExpenses = expenses.reduce(
        (total, expense) => total + expense.amount, 0
    );

    const difference = budget - totalExpenses;

    return (

        <div className="cards">

            <div className="card budget">
                <h3>💰 Budget</h3>
                <p>{budget} DH</p>
            </div>

            <div className="card expense">
                <h3>💸 Dépenses</h3>
                <p>{totalExpenses} DH</p>
            </div>

            <div
                className="card difference"
                style={{
                    background: difference >= 0 ? "#5cf69e" : "#ef4444",
                    border: difference >= 0
                        ? "5px solid #29e379"
                        : "5px solid #be123c"
                }}
            >
                <h3>⚖️ Écart</h3>
                <p>{difference} DH</p>
            </div>

        </div>

    );

}

export default SummaryCards;