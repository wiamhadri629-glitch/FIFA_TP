const PUBLIC_ACTIONS = ["LOGIN", "REGISTER", "LOGOUT", "SET_LEAGUES"];

const loggerMiddleware = (store) => (next) => (action) => {
    console.log("Action:", action);

    const { isAuthenticated } = store.getState().auth;

    if (!isAuthenticated && !PUBLIC_ACTIONS.includes(action.type)) {
        console.warn("Non connecté : redirection vers /login");
        if (window.location.pathname !== "/login") {
            window.history.pushState({}, "", "/login");
            window.dispatchEvent(new PopStateEvent("popstate"));
        }
        return;
    }

    const result = next(action);
    console.log("New State:", store.getState());
    return result;
};

export default loggerMiddleware;