import React, { useEffect, useState } from "react";
import Table from "./Table";

const UseEffectTask1 = () => {
  const [product, setProduct] = useState([]);

  async function fetchProduct() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const fData = await response.json();
      setProduct(fData);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div>
      <h1>Task</h1>
      {product.length === 0 ? (
        <h2>Loading...</h2>
      ) : (
        <Table data={product} setProduct={setProduct} />
      )}
    </div>
  );
};

export default UseEffectTask1;