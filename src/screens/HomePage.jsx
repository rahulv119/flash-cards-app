import { usecontext } from "../App"

function HomePage(){
    const {user}= usecontext();
    return (
        <>
        <div>
        <div>
            <p>Favourites</p>
        </div>
        <div>
            <Link>New Category</Link>
        </div>
        </div>
        <div className="tiles-container">
        {user.categories.map((cat, i) => (
            <div
            key={i}
            className="tile"
            onClick={() => {}}
            >
            <p>{cat}</p>
            <button>Add Card</button>
            </div>
        ))}
        </div>
        </>
    )
}