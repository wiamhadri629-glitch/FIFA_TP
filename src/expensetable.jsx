import { useSelector, useDispatch } from "react-redux";

import { deleteExpense } from "../Redux/ActionsCreators";

function ExpenseTable() {

    const expenses = useSelector(state => state.expenses.expenses);

    const dispatch = useDispatch();

    return (

        <table>

            <thead>
                <tr>
                    <th>Titre</th>
                    <th>Montant</th>
                    <th>Supprimer</th>
                </tr>
            </thead>

            <tbody>

                {expenses.map(expense => (

                    <tr key={expense.id}>

                        <td>{expense.title}</td>

                        <td>{expense.amount} DH</td>

                        <td>
                            <button
                                onClick={() => dispatch(deleteExpense(expense.id))}
                            >
                                X
                            </button>
                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default ExpenseTable;