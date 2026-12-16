const express = require('express');
const bodyParser = require('body-parser');

const { getStoredItems, storeItems } = require('./data/items');

const app = express();

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/items', async (req, res) => {
  const storedItems = await getStoredItems();


  const {category , subcategory , product_type , search , page = 1 , limit = 10} = req.query;

  let filteredItems = storedItems;


  if(category){
    filteredItems = filteredItems.filter(
      item => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if(subcategory){
    filteredItems = filteredItems.filter(
      item => item.subcategory.toLowerCase() === subcategory.toLowerCase()
    );
  }

  if(product_type){
    filteredItems = filteredItems.filter(
      item => item.product_type.toLowerCase() === product_type.toLowerCase()
    )
  }

  if(search){
    filteredItems = filteredItems.filter(
      item =>
        item.item_name.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase())
    )
  }


  const currentPage = Math.max(1 , parseInt(page) || 1);
  const itemsPerPage = Math.max(1 , parseInt(limit) || 10);

  const startIndex = (currentPage-1) * itemsPerPage;

  const paginatedItems = filteredItems.slice(
    startIndex , startIndex + itemsPerPage
  )

  const totalItems = filteredItems.length;
  const totalPages = Math.ceil(totalItems/itemsPerPage)


  // await new Promise((resolve, reject) => setTimeout(() => resolve(), 4000));
  res.json({
    items: paginatedItems,
    totalItems,
    totalPages,
    currentPage,
    itemsPerPage
  });
});

app.get('/items/:id', async (req, res) => {
  const storedItems = await getStoredItems();
  const item = storedItems.find((item) => item.id === req.params.id);

   if (!item) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  res.json({ item });
});

app.post('/items', async (req, res) => {
  const existingItems = await getStoredItems();
  const itemData = req.body;
  const newItem = {
    ...itemData,
    id: Math.random().toString(),
  };
  const updatedItems = [newItem, ...existingItems];
  await storeItems(updatedItems);
  res.status(201).json({ message: 'Stored new item.', item: newItem });
});

app.listen(8080);
