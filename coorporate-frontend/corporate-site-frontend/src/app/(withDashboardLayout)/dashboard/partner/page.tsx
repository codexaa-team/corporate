"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import DataTable from '@/components/ui/DataTable';
import FormModal from '@/components/ui/FormModal';
import ConfirmModal from '@/components/ui/ConfirmModal';
import Input from '@/components/form/Input';
import FileUpload from '@/components/form/FileUpload';
import { partnerSchema, PartnerFormData } from '@/lib/schemas';
import { useGetAllPartnersQuery, useCreatePartnerMutation, useUpdatePartnerMutation, useDeletePartnerMutation } from '@/redux/api/partnerApi/partnerApi';
import Image from "next/image";

const DashboardPartnerPage = () => {
  const { data: partnersResponse, isLoading, refetch } = useGetAllPartnersQuery(undefined);
  const [createPartner, { isLoading: creating }] = useCreatePartnerMutation();
  const [updatePartner, { isLoading: updating }] = useUpdatePartnerMutation();
  const [deletePartner, { isLoading: deleting }] = useDeletePartnerMutation();

  const partners = partnersResponse?.data || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<any>(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [itemToDelete, setItemToDelete] = useState<any>(null);

  const form = useForm<PartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      companyName: "",
      logo: [],
      title: "",
      website: "",
    },
    mode: "onChange",
  });

  const resetForm = () => {
    form.reset({
      companyName: "",
      logo: [],
      title: "",
      website: "",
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
      companyName: item.companyName || "",
      logo: [],
      title: item.title || "",
      website: item.website || "",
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
      await deletePartner({ id: itemToDelete._id }).unwrap();
      toast.success("Partner deleted successfully!");
      setIsConfirmModalOpen(false);
      setItemToDelete(null);
      refetch();
    } catch   {
      toast.error("Failed to delete partner");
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
      const validatedData = partnerSchema.parse(data);
      const formData = new FormData();
      formData.append("data", JSON.stringify({
        companyName: validatedData.companyName,
        title: validatedData.title,
        website: validatedData.website,
      }));
      if (validatedData.logo && validatedData.logo.length > 0) {
        formData.append("file", validatedData.logo[0]);
      }
      if (editingItem) {
        await updatePartner({ data: formData, id: editingItem._id }).unwrap();
        toast.success("Partner updated successfully!");
      } else {
        await createPartner(formData).unwrap();
        toast.success("Partner created successfully!");
      }
      setTimeout(() => refetch(), 500);
      handleCloseModal();
    } catch   {
      toast.error("Failed to submit partner");
    }
  };

  const columns = [
    { key: "logo", label: "Logo", render: (value : string) => value ? <Image width={60} height={60} src={value} alt="logo" className="rounded-lg size-12 object-cover"/> : null },
    { key: "companyName", label: "Company Name" },
    { key: "title", label: "Title" },
    { key: "website", label: "Website", render: (value : string) => value ? <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{value}</a> : "" },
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
        data={partners}
        columns={columns}
        title="Partners"
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchKey="companyName"
      />
      <FormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? "Edit Partner" : "Add Partner"}
        onSubmit={handleSubmit}
        onCancel={handleCloseModal}
        isSubmitting={creating || updating}
        submitText={editingItem ? "Update Partner" : "Add Partner"}
      >
        <Input
          label="Company Name"
          {...form.register("companyName")}
          error={form.formState.errors.companyName?.message}
          description="Enter the company name"
        />
        <Input
          label="Title"
          {...form.register("title")}
          error={form.formState.errors.title?.message}
          description="Enter the partner title"
        />
        <Input
          label="Website"
          {...form.register("website")}
          error={form.formState.errors.website?.message}
          description="Enter the company website URL"
        />
        <FileUpload
          label="Company Logo"
          value={form.watch("logo")}
          onChange={(files) => form.setValue("logo", files)}
          error={form.formState.errors.logo?.message}
          maxFiles={1}
        />
      </FormModal>
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={handleCloseConfirmModal}
        onConfirm={confirmDelete}
        title="Delete Partner"
        message={`Are you sure you want to delete "${itemToDelete?.companyName}"? This action cannot be undone.`}
        confirmText="Delete Partner"
        cancelText="Cancel"
        isLoading={deleting}
        type="danger"
      />
    </div>
  );
};

export default DashboardPartnerPage; 