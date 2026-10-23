import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";
const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchStatusActions.markFetchingStarted());
    fetch("http://localhost:8080/items", { signal })
      .then((res) => {
        return res.json();
      })
      .then(({ items }) => {
        dispatch(fetchStatusActions.markFetchingDone())
        dispatch(fetchStatusActions.markFetchingFinished())
        dispatch(itemsActions.addInitalItems(items[0]));
        // console.log("Items fetched", items);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Fetch error:", error);
          dispatch(fetchStatusActions.markFetchingFinished());
        }
      });

    return () => {
      controller.abort();
    };
  }, [dispatch, fetchStatus.fetchDone]);

  return (
    <></>
  );
};

export default FetchItems;
