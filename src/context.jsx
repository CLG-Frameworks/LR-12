import {createContext, useContext, useEffect, useState} from "react";


const AppContext = createContext(null);

const SEARCH_API_URL = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s="

const AppProvider = ({ children }) => {

    const [loading, setLoading] = useState(true);
    const [cocktails, setCocktails] = useState([]);
    const [searchTerm, setSearchTerm] = useState("a");

    useEffect(() => {
        const fetchDrinks = async () => {

            setLoading(true);
            try {
                const response = await fetch(`${SEARCH_API_URL}${searchTerm}`);
                const data = await response.json();
                const { drinks } = data;

                if (drinks) {
                    const resultDrinks = drinks.map((drink) => {
                        return {
                            id: drink.idDrink,
                            name: drink.strDrink,
                            img: drink.strDrinkThumb,
                            info: drink.strAlcoholic,
                            glass: drink.strGlass,
                        };
                    });
                    setCocktails(resultDrinks);
                } else {
                    setCocktails([]);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }

        };

        void fetchDrinks();
    }, [searchTerm]);

    return (
        <AppContext
            value={{
                loading,
                cocktails,
                searchTerm,
                setSearchTerm
            }}
        >
            { children }
        </AppContext>
    );
};

export const useGlobalContext = () => useContext(AppContext);

export { AppProvider };