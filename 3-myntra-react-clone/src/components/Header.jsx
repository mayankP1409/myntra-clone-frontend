import { IoMdPerson } from "react-icons/io";
import { FaHeartCirclePlus } from "react-icons/fa6";
import { IoBag } from "react-icons/io5";
import { Link , useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { fetchItems } from "../utils/fetchItems";
import { useState , useEffect } from "react";
import SearchSuggestions from "./SearchSuggestions";

const Header = ({searchTerm , setSearchTerm}) => {

  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState([]);

  const bag = useSelector(store => store.bag);
  const wishlist = useSelector(store => store.wishlist)

  const onSelect = async (item) => {
    try{
      navigate(`/product/${item.id}`)
      setSuggestions([])
    }catch (error) {
      console.log("error while fetching the product " , error)
    }
  }





  useEffect(() => {
    if(!searchTerm.trim()){
      setSuggestions([]);
      return ;
    }

    const timer = setTimeout(async () => {
      try{
        const results = await fetchItems({ search : searchTerm });

        setSuggestions(results);
      }catch (error) {
        console.error("Suggestion fetch error", error);
      }
    }, 400);

    return()=>{
      clearTimeout(timer);
    }

  }, [searchTerm]);





  const handleCategoryClick = (category) => {
    try {
      if(category)  {
        navigate(`/category/${category}`)
      } else {
        navigate("/")
      }

    }catch(error) {
      console.error("Category fetch error" , error);
    }
  }





  const handleSearchSubmit = (e) => {
    e.preventDefault()

    const search = searchTerm.trim();


    try{
      if(search){
        navigate(`/search?q=${encodeURIComponent(search)}`)
        setSuggestions([]);
      }else{
        navigate("/")
      }
    }catch(error) {
      console.log("search fetch error" , error)
    }
  }





  console.log("bag contains" , bag);

    return (
        <header>
        <div className="logo_container">
          <Link to="/" onClick={() => handleCategoryClick()}>
            <img
              className="myntra_home"
              src="images/myntra_logo.webp"
              alt="Myntra Home"
            />
          </Link>
        </div>
        <nav className="nav_bar">
          <a href="#" onClick = {(e) => {
            e.preventDefault();
            handleCategoryClick("Men");
          }}>
            Men
            </a>
          <a href="#" onClick = {(e) => {
            e.preventDefault();
            handleCategoryClick("Women");
          }}>Women</a>
          <a href="#" onClick = {(e) => {e.preventDefault();}}>Kids</a>
          <a href="#" onClick = {(e) => {e.preventDefault();}}>Home & Living</a>
          <a href="#" onClick = {(e) => {e.preventDefault();}}>Beauty</a>
          <a href="#" onClick = {(e) => {e.preventDefault();}}>
            Studio <sup>New</sup>
          </a>
        </nav>
        <form className="search_bar" onSubmit={handleSearchSubmit}>
          <span className="material-symbols-outlined search_icon">search</span>
          <input
            className="search_input"
            placeholder="Search for products, brands and more"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />

            {suggestions.length > 0 && (<SearchSuggestions suggestions={suggestions} onSelect={onSelect}/>)}
        </form>
        <div className="action_bar">
          <div className="action_container">
            <IoMdPerson />
            <span className="action_name">Profile</span>
          </div>

          <Link className="action_container" to="/wishlist">
            <FaHeartCirclePlus />
            <span className="action_name">Wishlist</span>
            <span className="bag-item-count">{wishlist.length}</span>
          </Link>

          <Link className="action_container" to="/bag">
           <IoBag />
            <span className="action_name">Bag</span>
            <span className="bag-item-count">{bag.length}</span>
          </Link>
        </div>
      </header>
    )
}

export default Header
