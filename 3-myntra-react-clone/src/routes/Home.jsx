import { useSelector } from "react-redux";
import { useOutletContext ,useSearchParams } from "react-router-dom";
import HomeItem from "../components/HomeItem";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { itemsActions } from "../store/itemsSlice";
import { fetchItems } from "../utils/fetchItems";


const Home = () => {
  const items = useSelector((store) => store.items);

  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const { searchTerm } = useOutletContext();
  const dispatch = useDispatch();
  const search = searchParams.get("q")

  useEffect(() => {

    const loadItems = async () => {
    try{
      const items = await fetchItems(category ? { category } : search ? {search} : {})

      dispatch(itemsActions.setItems(items))

    }catch (error) {
      console.log("error featching the products", error);
      }

    }

    loadItems();

  } , [category , search , dispatch])


  const filteredItems = items

  return (
    <main>
      <div className="items-container">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => <HomeItem key={item.id} item={item} />)
        ) : (
          <h2> No products found!</h2>
        )}
      </div>
    </main>
  );
};

export default Home;
