import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Input,
  Button,
  Card,
  Tag,
  Space,
  Modal,
  Form,
  InputNumber,
  message,
  Select,
  Popconfirm,
  Switch,
} from "antd";
import { Search, Plus, Edit, Trash2, Layers, Save } from "lucide-react";
import {
  fetchProducts,
  addProduct,
  deleteProduct,
  clearError,
} from "../../store/slices/productSlice";
import { fetchPartners } from "../../store/slices/partnerSlice";

const ProductList = () => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();
  const {
    items: dataSource,
    loading,
    error,
  } = useSelector((state) => state.products);
  const { items: partners } = useSelector((state) => state.partners);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchPartners()); // Manufacturer naam ke liye partners data fetch karein
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleAddProduct = async (values) => {
    setSubmitting(true);
    try {
      await dispatch(addProduct(values)).unwrap();
      message.success("Product successfully authorized!");
      handleCancel();
    } catch (err) {
      // Error Redux slice handle kar lega
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteProduct(id)).unwrap();
      message.success("Product removed");
    } catch (err) {
      message.error("Could not delete product");
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "SKU CODE",
      dataIndex: "sku_code",
      render: (s) => (
        <span className="font-black text-cyan-600 italic text-[10px]">{s}</span>
      ),
    },
    {
      title: "PRODUCT NAME",
      dataIndex: "name",
      render: (n) => (
        <span className="font-bold text-gray-800 uppercase text-xs">{n}</span>
      ),
    },
    {
      title: "CATEGORY",
      dataIndex: "category",
      render: (c) => <Tag className="uppercase">{c}</Tag>,
    },
    {
      title: "MANUFACTURER",
      dataIndex: "manufacturer_id",
      render: (id) => {
        const partner = partners.find((p) => (p.id || p._id) === id);
        return (
          <span className="font-bold text-gray-600">
            {partner?.name || "Unknown"}
          </span>
        );
      },
    },
    {
      title: "ACTION",
      render: (_, record) => (
        <Space>
          <Edit
            size={16}
            className="cursor-pointer text-cyan-600"
            onClick={() => {
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Popconfirm
            title="Remove?"
            onConfirm={() => handleDelete(record.id || record._id)}
          >
            <Trash2 size={16} className="cursor-pointer text-red-400" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="rounded-[2rem] border-none shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black italic">MASTER CATALOG</h2>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">
              Resource Management Database
            </p>
          </div>
          <Space>
            <Input
              prefix={<Search size={16} />}
              placeholder="Search SKU..."
              className="h-12 w-64 rounded-xl"
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Button
              type="primary"
              onClick={() => setIsModalOpen(true)}
              className="bg-cyan-600 h-12 rounded-xl"
            >
              <Plus /> ADD NEW ITEM
            </Button>
          </Space>
        </div>
      </Card>

      <Table
        dataSource={(dataSource || []).filter((i) =>
          i.sku_code?.toLowerCase().includes(searchText.toLowerCase()),
        )}
        columns={columns}
        loading={loading}
        rowKey={(r) => r.id || r._id}
      />

      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
        width={600}
        destroyOnClose
      >
        <div className="bg-cyan-600 p-6 text-white rounded-t-xl mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Layers /> Product Entry
          </h2>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddProduct}
          initialValues={{
            is_active: true,
            min_stock_level: 10,
            max_stock_level: 500,
          }}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="sku_code"
              label="SKU Code"
              rules={[{ required: true }]}
            >
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item
              name="name"
              label="Product Name"
              rules={[{ required: true }]}
            >
              <Input className="h-12 rounded-xl" />
            </Form.Item>
          </div>
          <Form.Item name="manufacturer_id" label="Manufacturer">
            <Select placeholder="Select Manufacturer" className="h-12">
              {partners.map((p) => (
                <Select.Option key={p.id || p._id} value={p.id || p._id}>
                  {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <div className="grid grid-cols-3 gap-4">
            <Form.Item name="category" label="Category">
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item name="unit" label="Unit">
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item name="is_active" label="Status" valuePropName="checked">
              <Switch />
            </Form.Item>
          </div>
          <Button
            type="primary"
            htmlType="submit"
            loading={submitting}
            className="w-full bg-cyan-600 h-12 rounded-xl"
          >
            <Save /> AUTHORIZE PRODUCT
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductList;
