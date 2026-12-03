import {useGlobalContext} from "../context.jsx";
import Loading from "./Loading.jsx";
import Cocktail from "./Cocktail.jsx";


export default function CocktailsList() {

    const { loading, cocktails } = useGlobalContext();

    if (loading) {
        return (
            <Loading />
        );
    }

    if (cocktails.length < 1) {
        return (
            <section className="section cocktails-section">
                <h1 className="section-title">
                    No cocktails matched your search criteria
                </h1>
            </section>
        );
    }

    return (
        <section className="section cocktails-section">
            <h2 className="section-title">
                Cocktails
            </h2>
            <div className="cocktails-center">
                {cocktails.map((item) => {
                    return <Cocktail key={ item.id } { ...item } />;
                })}
            </div>
        </section>
    );
}