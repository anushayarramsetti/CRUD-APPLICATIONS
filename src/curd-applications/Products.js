import React, { useEffect, useState } from "react";
import {
  createProduct,
  deleteProduct,
  filterProducts,
  getAllProducts,
  updateProduct,
} from "../apis/services";

const Products = () => {
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    stockQuantity: "",
    thumbnail: "",
  });

  const [filter, setFilter] = useState({
    category: "",
    minPrice: "",
    isOnSale: false,
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFilter = (e) => {
    setFilter({
      ...filter,
      [e.target.name]:
        e.target.type == "checkbox" ? e.target.checked : e.target.value,
    });
  };

  const getData = async () => {
    setLoading(true);
    try {
      const response = await getAllProducts();
      console.log(response.data.data);
      setProductsData(response.data.data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const filterProd = async () => {
    try {
      const response = await filterProducts(filter);
      console.log(response.data.data);
      setProductsData(response?.data.data);
      setFilter({
        category: "",
        minPrice: "",
        isOnSale: false,
      });
    } catch (error) {
      console.log(error);
    } finally {
    }
  };

  const createProd = async () => {
    setLoading(true);
    try {
      if (editId !== null) {
        const response = await updateProduct(editId, formData);
        console.log(response);
      } else {
        const response = await createProduct(formData);
        console.log(response);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setEditId(null);
      setLoading(false);
      getData();
      setFormData({
        name: "",
        sku: "",
        description: "",
        price: "",
        category: "",
        brand: "",
        stockQuantity: "",
        thumbnail: "",
      });
    }
  };

  const deleteProd = async (id) => {
    try {
      const respo = await deleteProduct(id);
      console.log(respo);
    } catch (error) {
      console.log(error);
    } finally {
      getData();
    }
  };

  const editProduct = (product, id) => {
    setEditId(id);
    setFormData({
      name: product.name,
      sku: product.sku,
      description: product.description,
      price: product.price,
      category: product.category,
      brand: product.brand,
      stockQuantity: product.stockQuantity,
      thumbnail: product.thumbnail,
    });
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      {loading && <p>Loading.........</p>}
      {msg && <p>{msg}</p>}
      <form onSubmit={createProd}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />
        <br />
        <br />

        <label>SKU</label>
        <input
          type="text"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          placeholder="Enter SKU"
          required
        />
        <br />
        <br />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description"
          required
        />
        <br />
        <br />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price"
          min="0.01"
          step="0.01"
          required
        />
        <br />
        <br />

        <label>Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Enter category"
          required
        />
        <br />
        <br />

        <label>Brand</label>
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          placeholder="Enter brand"
          required
        />
        <br />
        <br />

        <label>Stock Quantity</label>
        <input
          type="number"
          name="stockQuantity"
          value={formData.stockQuantity}
          onChange={handleChange}
          placeholder="Enter stock quantity"
          min="0"
          required
        />
        <br />
        <br />

        <label>Thumbnail URL</label>
        <input
          type="url"
          name="thumbnail"
          value={formData.thumbnail}
          onChange={handleChange}
          placeholder="Enter image URL"
          required
        />
        <br />
        <br />

        <button type="submit">Add Product</button>
      </form>{" "}
      <br />
      <div>
        <select value={filter.category} name="category" onChange={handleFilter}>
          {[...new Set(productsData.map((prod) => prod.category))].map(
            (category) => {
              return <option value={category}>{category}</option>;
            },
          )}
        </select>
        <input
          type="number"
          placeholder="Min Price"
          value={filter.minPrice}
          name="minPrice"
          onChange={handleFilter}
        />
        <input
          type="checkbox"
          checked={filter.isOnSale}
          name="isOnSale"
          onChange={handleFilter}
        />{" "}
        <label>IS ON SALE</label>
        <button onClick={() => filterProd()}>APPLY</button>
      </div>
      <div>
        {productsData &&
          productsData?.map((product) => {
            return (
              <div>
                <img src={product.images[0]} />
                <h1>{product.name}</h1>
                <p>{product.price}</p>
                <p>{product.rating}</p>
                <button onClick={() => editProduct(product, product._id)}>
                  EDIT
                </button>
                <button onClick={() => deleteProd(product._id)}>DELETE</button>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Products;
