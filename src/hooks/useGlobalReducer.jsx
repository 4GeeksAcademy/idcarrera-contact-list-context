import React, { createContext, useContext, useState, useEffect } from "react";
import getState from "../store.js";

export const Context = createContext(null);

export const useGlobalContext = () => useContext(Context);

export const GlobalProvider = ({ children }) => {
    const state = getState({
        getStore: () => store,
        getActions: () => actions,
        setStore: updatedStore => setStore(prev => ({ ...prev, ...updatedStore }))
    });

    const [store, setStore] = useState(state.store);
    const actions = state.actions;

    return (
        <Context.Provider value={{ store, actions }}>
            {children}
        </Context.Provider>
    );
};
