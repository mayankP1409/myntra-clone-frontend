export const fetchItems = async (filters = {} , signal) => {
    const queryParams = new URLSearchParams();

    Object.entries(filters).forEach(([key , value]) => {
        if(value) {
            queryParams.append(key , value);
        }
    });

    const response = await fetch(
         `http://localhost:8080/items?${queryParams.toString()}`,
         {signal}
    );

    if(!response.ok) {
        throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    return data.items;
}


// fetch one product by ID
export const fetchItemById = async (id) => {
    const response = await fetch(`http://localhost:8080/items/${id}`)

    if(!response.ok) {
        throw new Error("Failed to fetch product")
    }

    const data = await response.json();

    return data.item;
}
