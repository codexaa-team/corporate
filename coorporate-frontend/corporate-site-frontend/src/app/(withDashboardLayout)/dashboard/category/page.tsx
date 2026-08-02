"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import DataTable from '@/components/ui/DataTable';
import FormModal from '@/components/ui/FormModal';
import ConfirmModal from '@/components/ui/ConfirmModal';
import Input from '@/components/form/Input';
import { categorySchema, CategoryFormData } from '@/lib/schemas';
import { useGetAllCategoriesQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation } from '@/redux/api/categoryApi/categoryApi';

const DashboardCategoryPage = () => {
  const { data: categoriesResponse, isLoading, refetch } =  useGetAllCategoriesQuery(undefined)
  const [createCategory, { isLoading: creating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
  const [deleteCategory, { isLoading: deleting }] = useDeleteCategoryMutation();

  const categories = categoriesResponse?.data || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [itemToDelete, setItemToDelete] = useState<any>(null);

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
    },
    mode: "onChange",
  });

  const resetForm = () => {
    form.reset({
      name: "",
    });
    form.clearErrors();
  };

  const handleAdd = () => {
    setEditingItem(null);
    resetForm();
    setIsModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    form.reset({
      name: item.name || "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = (item: any) => {
    setItemToDelete(item);
    setIsConfirmModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await deleteCategory({ id: itemToDelete._id }).unwrap();
      toast.success("Category deleted successfully!");
      setIsConfirmModalOpen(false);
      setItemToDelete(null);
      refetch();
    } catch   {
      toast.error("Failed to delete category");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    resetForm();
  };

  const handleCloseConfirmModal = () => {
    setIsConfirmModalOpen(false);
    setItemToDelete(null);
  };

  const handleSubmit = async () => {
    try {
      const isValid = await form.trigger();
      if (!isValid) {
        toast.error("Please fix the validation errors before submitting.");
        return;
      }
      const data = form.getValues();
      const validatedData = categorySchema.parse(data);
      if (!validatedData.name || typeof validatedData.name !== 'string' || validatedData.name.trim() === '') {
        toast.error("Category name is required.");
        return;
      }
      console.log("Submitting category:", validatedData);
      if (editingItem) {
        await updateCategory({ data: { name: validatedData.name }, id: editingItem._id }).unwrap();
        toast.success("Category updated successfully!");
      } else {
        await createCategory({ name: validatedData.name }).unwrap();
        toast.success("Category created successfully!");
      }
      setTimeout(() => refetch(), 500);
      handleCloseModal();
    } catch   {
      toast.error("Failed to submit category");
    }
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "createdAt", label: "Created", render: (value : string) => value ? new Date(value).toLocaleDateString() : "" },
  ];

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <DataTable
        data={categories}
        columns={columns}
        title="Categories"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchKey="name"
      />
      <FormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? "Edit Category" : "Add Category"}
        onSubmit={handleSubmit}
        onCancel={handleCloseModal}
        isSubmitting={creating || updating}
        submitText={editingItem ? "Update Category" : "Add Category"}
      >
        <Input
          label="Category Name"
          {...form.register("name")}
          error={form.formState.errors.name?.message}
          description="Enter a descriptive name for your category"
        />
      </FormModal>
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={handleCloseConfirmModal}
        onConfirm={confirmDelete}
        title="Delete Category"
        message={`Are you sure you want to delete "${itemToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete Category"
        cancelText="Cancel"
        isLoading={deleting}
        type="danger"
      />
    </div>
  );
};

export default DashboardCategoryPage; 