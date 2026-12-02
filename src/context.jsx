import {createRoot} from "react-dom/client";
import {createContext, useContext} from "react";


const AppContext = createContext(null);

const AppProvider = ({ children }) => {
    return (
        <AppContext
            value={{

            }}
        >
            { children }
        </AppContext>
    );
};

export const useGlobalContext = () => useContext(AppContext);

export { AppProvider };


/*
import React from "react";

const AppContext = React.createContext(null);

const AppProvider = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const openSidebar = () => {
        setIsSidebarOpen(true);
    };
    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    return (
        <AppContext
            value={{
                isModalOpen,
                isSidebarOpen,
                openSidebar,
                closeSidebar,
                openModal,
                closeModal,
            }}
        >
            {children}
        </AppContext>
    );
};

export { AppContext, AppProvider };
*/