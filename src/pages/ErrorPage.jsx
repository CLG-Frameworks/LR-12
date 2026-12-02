import {Link} from "react-router-dom";


export default function ErrorPage() {
    return (
        <section className="section error-page">
            <div className="error-container">
                <h1>
                    Oops! It`s dead end
                </h1>
                <Link className="btn-primary" to="/">
                    Back home
                </Link>
            </div>
        </section>
    );
}