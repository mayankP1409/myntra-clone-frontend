import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";
import { fetchItems } from "../utils/fetchItems";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;


    const loadItems = async () => {
      try {
        dispatch(fetchStatusActions.markFetchingStarted());

        const items = await fetchItems({}, signal);

        dispatch(itemsActions.setItems(items));
        dispatch(fetchStatusActions.markFetchingDone());

      }catch (error){
        if(error.name !== "AbortError"){
          console.error("Fetch error:", error);
        }
      }finally {
        dispatch(fetchStatusActions.markFetchingFinished());
      }
    };

    loadItems();


    // fetch("http://localhost:8080/items", { signal })
    //   .then((res) => {
    //     return res.json();
    //   })
    //   .then(({ items }) => {
    //     dispatch(fetchStatusActions.markFetchingDone());
    //     dispatch(fetchStatusActions.markFetchingFinished());
    //     dispatch(itemsActions.setItems(items));
    //     // console.log("Items fetched", items);
    //   })
    //   .catch((error) => {
    //     if (error.name !== "AbortError") {
    //       console.error("Fetch error:", error);
    //       dispatch(fetchStatusActions.markFetchingFinished());
    //     }
    //   });

    return () => {
      controller.abort();
    };
  }, [dispatch, fetchStatus.fetchDone]);

  return null;
};

export default FetchItems;
