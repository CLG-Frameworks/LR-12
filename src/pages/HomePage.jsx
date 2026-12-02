import SearchForm from "../components/SearchForm.jsx";
import CocktailsList from "../components/CocktailsList.jsx";


export default function HomePage() {
    return (
        <main>
            <SearchForm />
            <CocktailsList />
        </main>
    );
}