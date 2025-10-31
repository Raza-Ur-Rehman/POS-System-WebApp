import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Box,
} from "@mui/material";

const ProductCard = ({ image, name, price, category, onEdit, onDelete }) => {
  return (
    <Card
      sx={{
        maxWidth: 320,
        borderRadius: 3,
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
          transform: "translateY(-3px)",
        },
      }}
    >
      <CardMedia
        component="img"
        height="180px"
        image={image || "../../../images/placeholderimage.png"}
        alt={name}
        sx={{ objectFit: "cover", width: "300px", borderBottom: "1px solid #eee" }}
      />
      <CardContent>
        <Typography variant="h5" component="div" fontWeight="bold" gutterBottom>
          {name || "Product Name"}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {category || "Category"}
        </Typography>

        <Typography
          variant="h6"
          color="primary"
          fontWeight="bold"
          sx={{ mt: 1 }}
        >
          {price ? `Rs. ${price}` : "Rs. 0.00"}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: "#56b656", textTransform: "none" }}
            onClick={onEdit}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            sx={{ textTransform: "none" }}
            onClick={onDelete}
          >
            Delete
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
