import {
    SET_BUDGET,
    ADD_EXPENSE,
    DELETE_EXPENSE
} from "./ActionsTypes";

export function setBudget(budget) {
    return {
        type: SET_BUDGET,
        payload: budget
    };
}

export function addExpense(expense) {
    return {
        type: ADD_EXPENSE,
        payload: expense
    };
}

export function deleteExpense(id) {
    return {
        type: DELETE_EXPENSE,
        payload: id
    };
}