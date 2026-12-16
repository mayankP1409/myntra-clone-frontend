import { useParams } from "react-router-dom";
import { useEffect , useState } from "react";
import { fetchItemById } from "../utils/fetchItems";
import { useDispatch , useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { wishlistActions } from "../store/wishlistSlice";


const ProductDetails = () => {

    const {id} = useParams();

    const dispatch = useDispatch();

    const bagItems = useSelector((Store) => Store.bag)
    const wishlistItems = useSelector((Store) => Store.wishlist)

    const wishlistFound = wishlistItems.includes(id);

    const handleAddToWishlist = () => {
        dispatch(wishlistActions.addToWishlist(id))
    }

    const handleRemoveFromWishlist = () => {
        dispatch(wishlistActions.removeFromWishlist(id))
    }


    const elementFound = bagItems.indexOf(id) >= 0;

    const handleAddBag = () => {
        dispatch(bagActions.addToBag(id));
    }

    const handleRemoveBag = () => {
        dispatch(bagActions.removeFromBag(id));
    }
    const [product , setProduct] = useState(null)

    const [loading , setLoading] = useState(true);

    useEffect (() => {

        const loadProduct = async () => {
            try {
                setLoading(true);

                const item = await fetchItemById(id);

                setProduct(item);
            }catch (error) {
                console.log("Error fetching product:" , error);
                setProduct(null);
            }finally {
                setLoading(false)
            }
        };

        loadProduct();

    }, [id]);


    if(loading){
        return (
            <h2>Loading product...</h2>
        )
    }

    if(!product) {
        return (
            <h2>Product not found!</h2>
        )
    }


    return (

<div className="product-details">
  <img src={product.image} alt={product.item_name} />

  <div className="product-info">
    <h2>{product.company}</h2>
    <h3>{product.item_name}</h3>

    <div className="product-price">
      ₹{product.current_price}
      <span className="product-original-price">
        ₹{product.original_price}
      </span>
      <span className="product-discount">
        ({product.discount_percentage}% OFF)
      </span>
    </div>

    <div className="product-rating">
      {product.rating?.stars} ⭐ | {product.rating?.count} Ratings
    </div>

    <div className="product-buttons">
        {elementFound ? (
            <button className="add-to-bag" onClick={handleRemoveBag}>REMOVE FROM THE BAG</button>
        ) : (
            <button className="add-to-bag" onClick={handleAddBag}>ADD TO BAG</button>
        )}

      <button
    className={`add-to-wishlist ${wishlistFound ? "active" : ""}`}
    onClick={wishlistFound ? handleRemoveFromWishlist : handleAddToWishlist}
>
    {wishlistFound ? "♥ REMOVE FROM WISHLIST" : "♡ ADD TO WISHLIST"}
</button>
    </div>
  </div>
</div>

    );
}

export default ProductDetails;
