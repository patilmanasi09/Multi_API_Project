import React from "react";
import UseProducts from "../customHook/UseProducts";

const Receipes = () => {
  const { data, error, loading } = UseProducts(
    "https://dummyjson.com/recipes"
  );

  if (loading) return <h1>Loading...</h1>;

  if (error) return <h1>Error 404 - Data Not Found</h1>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Recipes</h1>

      <div className="row">
        {data?.recipes.map((r) => (
          <div className="col-md-3 mb-4" key={r.id}>
            <div className="card h-100 shadow-sm">
              
              <img
                src={r.image}
                alt={r.name}
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <h5>{r.name}</h5>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Receipes;