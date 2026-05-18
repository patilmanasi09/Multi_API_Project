import React from "react";
import UseProducts from "../customHook/UseProducts";

const Products = () => {
  const { data, loading, error } = UseProducts(
    "https://dummyjson.com/products"
  );

  if (loading) return <h1>Loading...</h1>;

  if (error) return <h1>Error in API</h1>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Products</h1>
      <h2 className="text-center mb-4">Render prodcuts here</h2>

      <div className="row">
        {data.products?.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100 shadow-sm p-3">

              <div className="card-body">
                <h4 className="card-title">{p.title}</h4>

                <p className="card-text">
                  {p.description}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;