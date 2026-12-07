
import { useState } from 'react';
import axios from 'axios';
import './App.css'
function App() {

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');

  const API = 'https://jsonplaceholder.typicode.com/posts';

  // GET - Fetch Products
  const fetchProducts = async () => {
    try {
      const response = await axios.get(API);

      setProducts(response.data);
      setMessage('Products fetched successfully!');

    } catch (error) {
      setMessage('Error fetching products!');
    }
  };

  // POST - Add Product
  const addProduct = async () => {
    const newProduct = {
      title: 'Wireless Headphones',
      body: 'Bluetooth headphones with noise cancellation'
    };

    try {
      const response = await axios.post(API, newProduct);

      setProducts(prev => [...prev, response.data]);
      setMessage('Product added successfully!');

    } catch (error) {
      setMessage('Error adding product!');
    }
  };

  // PUT - Update Product
  const updateProduct = async () => {
    const updatedProduct = {
      title: 'Updated Laptop',
      body: 'Laptop with 16GB RAM and 512GB SSD'
    };

    try {
      const response = await axios.put(`${API}/1`, updatedProduct);

      setProducts(prev =>
        prev.map(product =>
          product.id === 1
            ? { ...product, ...response.data, id: 1 }
            : product
        )
      );

      setMessage('Product updated successfully!');

    } catch (error) {
      setMessage('Error updating product!');
    }
  };

  // DELETE - Delete Product
  const deleteProduct = async () => {
    try {
      await axios.delete(`${API}/1`);

      setProducts(prev =>
        prev.filter(product => product.id !== 1)
      );

      setMessage('Product deleted successfully!');

    } catch (error) {
      setMessage('Error deleting product!');
    }
  };

  return (
    <div className="container">

      <h1>Product Management System</h1>

      <p className="subtitle">SAMPLE UI DESIGN</p>

      <div className="buttons">

        <button onClick={fetchProducts}>
          Fetch Products
        </button>

        <button onClick={addProduct}>
          Add Product
        </button>

        <button onClick={updateProduct}>
          Update Product
        </button>

        <button onClick={deleteProduct}>
          Delete Product
        </button>

      </div>

      <p className="message">{message}</p>

      <h3>Product List</h3>

      {products.map(product => (

        <div className="product" key={product.id}>

          <p><b>ID:</b> {product.id}</p>

          <p>
            <b>Product Name:</b> {product.title}
          </p>

          <p>
            <b>Description:</b> {product.body}
          </p>

        </div>

      ))}

    </div>
  );
}

export default App;
