import {useGlobalContext} from "../context.jsx";
import {useEffect, useRef} from "react";


export default function SearchForm() {

    const { setSearchTerm } = useGlobalContext();
    const searchValue = useRef(null);
    const searchCocktail = () => {
        setSearchTerm(searchValue.current.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    useEffect(() => {
        searchValue.current.focus();
    }, [])

    return (
        <section className="section search">
            <form className="search-form" onSubmit={handleSubmit}>
                <div className="form-control">
                    <label htmlFor="name">
                        Search your favorite cocktail
                    </label>
                    <input
                        type="text"
                        id="name"
                        ref={searchValue}
                        onChange={searchCocktail}
                    />
                </div>
            </form>
        </section>
    );
}