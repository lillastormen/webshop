import { useState } from "react";
import { Link } from "react-router";
import {
  Alert,
  Box,
  Button,
  Card,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Modal } from "../../components/Modal/Modal";
import { CategoryForm } from "../../components/Category/CategoryForm";
import { useCategories } from "../../hooks/useCategories";
import { useProducts } from "../../hooks/useProducts";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "../../services/categoryService";
import type { Category } from "../../types/Category";

const CATEGORY_IN_USE_MESSAGE =
  "Products exist in this category. Category can not be deleted";

type ModalState = { mode: "add" } | { mode: "edit"; category: Category } | null;

export default function CategoryPage() {
  const { categories, loading, error, setError, loadCategories } =
    useCategories();
  const { products } = useProducts();

  const [modal, setModal] = useState<ModalState>(null);
  const [formError, setFormError] = useState<string | undefined>(undefined);

  const hasProducts = (categoryId: number) =>
    products.some((product) => product.categoryId === categoryId);

  const openModal = (state: Exclude<ModalState, null>) => {
    setFormError(undefined);
    setError(null);
    setModal(state);
  };

  const closeModal = () => {
    setModal(null);
    setFormError(undefined);
  };

  const handleSave = async (name: string) => {
    if (!modal) return;

    try {
      if (modal.mode === "add") {
        await createCategory(name);
      } else {
        await updateCategory(modal.category.id, name);
      }

      closeModal();
      await loadCategories();
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Could not save category",
      );
    }
  };

  const handleDelete = async (category: Category) => {
    if (hasProducts(category.id)) {
      setError(CATEGORY_IN_USE_MESSAGE);
      return;
    }

    if (!window.confirm(`Delete the category ${category.name}?`)) return;

    try {
      await deleteCategory(category.id);
      await loadCategories();
    } catch (error) {
      console.error(error);
      setError(
        error instanceof Error && error.message === "Category is in use"
          ? CATEGORY_IN_USE_MESSAGE
          : "Could not delete category",
      );
    }
  };

  return (
    <Box data-cy="category-page">
      <Typography component="h1" variant="h5">
        Category Management
      </Typography>

      <Stack direction="row" spacing={3} sx={{ my: 3 }}>
        <Button component={Link} to="/admin">
          Products
        </Button>

        <Button
          variant="contained"
          data-cy="add-category"
          onClick={() => openModal({ mode: "add" })}
        >
          Add new category
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" data-cy="category-page-error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <p>Loading categories...</p>
      ) : (
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {" "}
                  <TableCell>Category</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id} hover data-cy="category-row">
                    <TableCell data-cy="category-name">
                      {category.name}
                    </TableCell>

                    <TableCell>
                      <IconButton
                        aria-label={`Edit ${category.name}`}
                        data-cy="edit-category"
                        onClick={() => openModal({ mode: "edit", category })}
                      >
                        <EditIcon />
                      </IconButton>

                      <IconButton
                        aria-label={`Delete ${category.name}`}
                        data-cy="delete-category"
                        onClick={() => handleDelete(category)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {modal && (
        <Modal
          title={modal.mode === "add" ? "Add new category" : "Edit category"}
          testId="category"
          onClose={closeModal}
        >
          <CategoryForm
            key={modal.mode === "edit" ? modal.category.id : "new"}
            initialName={modal.mode === "edit" ? modal.category.name : ""}
            error={formError}
            onSubmit={handleSave}
          />
        </Modal>
      )}
    </Box>
  );
}
