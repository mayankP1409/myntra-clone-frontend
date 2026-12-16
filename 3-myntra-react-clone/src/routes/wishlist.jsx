import { useSelector } from "react-redux";
import HomeItem from "../components/HomeItem";

const Wishlist = () => {

    const wishlistItems = useSelector(state => state.wishlist);
    const items = useSelector( state => state.items);


    const finalItems = items.filter(item => {
        return wishlistItems.includes(item.id);
    });


    return (
        <main>
      <div className="wishlist-page">
        <h2>My Wishlist ({finalItems.length})</h2>


        {finalItems.length === 0 ? (
        <div className="wishlist-empty">
          <h3>Your Wishlist is Empty</h3>
          <p>Save your favourite products here!</p>
        </div>
      ) : (
        <div className="wishlist-items-container">
          {finalItems.map(item => (
            <HomeItem key={item.id} item={item} />
          ))}
        </div>
      )}

      </div>
    </main>
    )
}

export default Wishlist;
