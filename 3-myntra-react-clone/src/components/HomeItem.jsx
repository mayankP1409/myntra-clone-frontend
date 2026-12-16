import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { IoIosAddCircleOutline } from "react-icons/io";
import { MdOutlineDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { wishlistActions } from "../store/wishlistSlice";


const HomeItem = ({item}) => {
    const dispatch = useDispatch()


    const navigate = useNavigate();


    const bagItems = useSelector(store => store.bag)

    const elementFound = bagItems.indexOf(item.id) >= 0;

    const wishlistItems = useSelector(store => store.wishlist);
    const wishlistFound = wishlistItems.indexOf(item.id) >= 0;



    console.log(item.id, elementFound)

    const handleCardClick = () => {
        navigate(`/product/${item.id}`)
    };

    const handleAddBag = (event) => {
        event.stopPropagation();
        dispatch(bagActions.addToBag(item.id))
    }

    const handleRemove = (event) => {
        event.stopPropagation();
        dispatch(bagActions.removeFromBag(item.id))
    }


    const handleAddWishlist = (event) => {
        event.stopPropagation();
        dispatch(wishlistActions.addToWishlist(item.id))
    }

    const handleRemoveWishlist = (event) => {
        event.stopPropagation();
        dispatch(wishlistActions.removeFromWishlist(item.id))
    }

return (
     <div className="item-container" onClick={() => handleCardClick()}>
      <img className="item-image" src={item.image} alt="item image" />
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
    {elementFound ? (<button type="button" className="btn-add-bag btn btn-danger" onClick={handleRemove}>
        <MdOutlineDelete />
        Remove</button>
    ) : (<button type="button" className="btn-add-bag btn btn-success" onClick={handleAddBag}> <IoIosAddCircleOutline /> Add to Bag</button>)}

  <button
  type="button"
  className={`btn-wishlist ${wishlistFound ? "active" : ""}`}
  onClick={wishlistFound ? handleRemoveWishlist : handleAddWishlist}
>
  {wishlistFound ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}
</button>

    </div>
)
}

export default HomeItem;
