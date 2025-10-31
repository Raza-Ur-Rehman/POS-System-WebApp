
import { Grid } from "@mui/material";
import ProductCard from "../Components/common/Productcard";
import { products } from "../utils/Product";

const ProductPage = () => {
  
  return (
    <Grid container spacing={3}>
      {products.map((p) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
          <ProductCard
            image={p.image}
            name={p.name}
            price={p.price}
            category={p.category}
            onEdit={() => console.log("Edit", p.id)}
            onDelete={() => console.log("Delete", p.id)}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductPage;
