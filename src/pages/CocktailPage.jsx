import {Link, useParams} from "react-router";
import {useEffect, useState} from "react";
import Loading from "../components/Loading.jsx";

const COCKTAIL_INFO_API_URL = "https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=";


export default function CocktailPage() {

    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [cocktail, setCocktail] = useState(null);

    useEffect(() => {
        async function getCocktail() {
            setLoading(true);
            try {
                const response = await fetch(`${COCKTAIL_INFO_API_URL}${id}`);
                const data = await response.json();
                if (data.drinks) {
                    const {
                        strDrink: name,
                        strDrinkThumb: image,
                        strAlcoholic: info,
                        strCategory: category,
                        strGlass: glass,
                        strInstructions: instruction,
                        strIngredient1,
                        strIngredient2,
                        strIngredient3,
                        strIngredient4,
                        strIngredient5,
                    } = data.drinks[0];
                    const ingredients = [
                        strIngredient1,
                        strIngredient2,
                        strIngredient3,
                        strIngredient4,
                        strIngredient5,
                    ].filter(Boolean);
                    const newCocktail = {
                        name,
                        image,
                        info,
                        category,
                        glass,
                        instruction,
                        ingredients,
                    };
                    setCocktail(newCocktail);
                } else {
                    setCocktail(null);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        void getCocktail();
    }, [id]);

    if (loading) {
        return <Loading />;
    }

    if (!cocktail) {
        return (
            <section className="section cocktail-section">
                <Link to="/" className="btn btn-primary">
                    Back home
                </Link>
                <h2 className="section-title">
                    No cocktail to display
                </h2>
            </section>
        );
    }

    const { name, image, info, category, glass, instruction, ingredients } = cocktail;

    return (
        <section className="section cocktail-section">
            <Link to="/" className="btn btn-primary">
                Back home
            </Link>
            <h2 className="section-title">
                {name}
            </h2>
            <div className="drink">
                <img src={image} alt={name} />
                <div className="drink-info">
                    <p>
                        <span className="drink-data">category:</span>
                        {category}
                    </p>
                    <p>
                        <span className="drink-data">info:</span>
                        {info}
                    </p>
                    <p>
                        <span className="drink-data">glass:</span>
                        {glass}
                    </p>
                    <p>
                        <span className="drink-data">instruction:</span>
                        {instruction}
                    </p>
                    <p>
                        <span className="drink-data">ingredients:</span>
                        {ingredients.map((item) => {
                            return <span key={item}> {item}</span>;
                        })}
                    </p>
                </div>
            </div>
        </section>
    );
}