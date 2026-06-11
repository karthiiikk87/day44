import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Button,
  Typography,
} from "@mui/material";

export default function ProductCard() {
  return (
    <Card sx={{ maxWidth: 400, mx: "auto", mt: 5 }}>
      <CardHeader title="iPhone 15" subheader="Latest Apple Product" />

      <CardContent>
        <Typography variant="body2" color="text.secondary">
          Powerful A17 chip, amazing camera, and premium design.
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" variant="contained">
          Buy Now
        </Button>

        <Button size="small" variant="outlined">
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}