import React, {useState} from 'react';
import Greeter from './components/Greeter';
import ShoppingList from './components/ShoppingList';
import ShoppingListForm from './components/ShoppingListForm';
import Item from './models/item';
import { v4 as getId } from 'uuid';
//import './App.css';


function App() {
  const [items, setItems] = useState<Item[]>([]);
  const addItem = (product: string, quantity: number) => {
    const newItem: Item = {
      id: getId() as unknown as number, // This is a workaround since uuid generates a string, but our Item interface expects a number. In a real application, you might want to adjust the Item interface to accept string IDs.
      product,
      quantity
    };
    setItems([...items, newItem]);
  };
 

  return (
    <div className="App">
       <Greeter person="Eche" />
       <ShoppingList items={items} />
       <ShoppingListForm onAddItem={addItem} />
    </div>
  );
}

export default App;
