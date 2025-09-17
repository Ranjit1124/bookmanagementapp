import { useState } from "react";
import Toast from "../components/toast";
import BookDialog from "../components/BookDialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addBook } from "../api/api";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showToast = (message, severity = "success") =>
    setToast({ open: true, message, severity });
    const handleCloseToast = () => setToast({ ...toast, open: false });

  const addMutation = useMutation({
    mutationFn: addBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      showToast("Book added successfully", "success");
      setTimeout(() => {
    navigate("/");
  }, 1500); 
    },
    onError: () => showToast("Failed to add book", "error"),
  });

  return (
    <>
      <BookDialog
        open={true}
        onClose={() => navigate("/")}
        onSave={(book) => addMutation.mutate(book)}
      />

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={handleCloseToast}
      />
    </>
  );
};

export default AddBook;
