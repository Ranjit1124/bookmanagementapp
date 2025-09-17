import { Card, CardContent, Typography, Box, IconButton, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useState } from "react";

const Book = ({ book, onEdit, onDelete }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card sx={{ width: 280, borderRadius: 3, boxShadow: 3, p: 1, m: 1, position: "relative" }}>
      {/* Menu Icon */}
      <IconButton
        aria-label="more"
        sx={{ position: "absolute", top: 5, right: 5 }}
        onClick={handleMenuOpen}
      >
        <MoreVertIcon />
      </IconButton>

      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        <MenuItem
          onClick={() => {
            handleMenuClose();
            onEdit(book);
          }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleMenuClose();
            onDelete(book._id);
          }}
        >
          Delete
        </MenuItem>
      </Menu>

      {/* Book Content */}
      <CardContent>
        <Typography variant="h6">{book.title}</Typography>
        <Typography variant="body2"><strong>Author:</strong> {book.author}</Typography>
        <Typography variant="body2"><strong>Genre:</strong> {book.genre}</Typography>
        <Typography variant="body2"><strong>Year:</strong> {book.year}</Typography>
        <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: book.available ? "green" : "red",
              mr: 1,
            }}
          />
          <Typography variant="body2">
            {book.available ? "Available" : "Issued"}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default Book;
