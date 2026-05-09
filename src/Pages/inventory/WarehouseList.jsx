import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Card,
  Button,
  Tag,
  message,
  Modal,
  Form,
  Input,
  Switch,
} from "antd";
import { MapPin, Home, Plus, Save } from "lucide-react";
import {
  fetchWarehouses,
  addWarehouse,
  clearError,
} from "../../store/slices/warehouseSlice";

const WarehouseList = () => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();
  const {
    items: dataSource,
    loading,
    error,
  } = useSelector((state) => state.warehouses);

  useEffect(() => {
    dispatch(fetchWarehouses());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleAddWarehouse = async (values) => {
    setSubmitting(true);
    try {
      await dispatch(addWarehouse(values)).unwrap();
      message.success("Warehouse registered successfully!");
      setIsModalOpen(false);
      form.resetFields();
    } catch (err) {
      // Error Redux slice handle kar lega
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      title: "SITE NAME",
      dataIndex: "name",
      render: (n) => (
        <span className="font-black text-gray-800 italic uppercase">{n}</span>
      ),
    },
    {
      title: "TYPE",
      dataIndex: "type",
      render: (t) => (
        <Tag className="border-none bg-gray-100 font-black text-[9px] uppercase italic tracking-wider px-3">
          {t}
        </Tag>
      ),
    },
    {
      title: "LOCATION",
      dataIndex: "location",
      render: (l) => (
        <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
          <MapPin size={14} /> {l}
        </div>
      ),
    },
    {
      title: "CONTACT",
      render: (_, r) => (
        <div className="text-[10px] font-bold">
          {r.contact_person} <br />{" "}
          <span className="text-gray-400">{r.contact_phone}</span>
        </div>
      ),
    },
    {
      title: "STATUS",
      dataIndex: "is_active",
      render: (a) => (
        <Tag
          color={a ? "cyan" : "red"}
          className="font-black text-[8px] uppercase"
        >
          {a ? "ACTIVE" : "INACTIVE"}
        </Tag>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 p-10 rounded-[2.5rem] text-white flex justify-between items-center relative overflow-hidden">
        <h2 className="text-3xl font-black italic uppercase flex items-center gap-4">
          <Home size={32} className="text-cyan-400" /> Logistic Nodes
        </h2>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="h-14 px-10 bg-white rounded-2xl font-black italic uppercase text-xs tracking-widest text-gray-900"
        >
          <Plus size={16} /> REGISTER NEW NODE
        </Button>
      </div>

      <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden p-0">
        <Table
          columns={columns}
          dataSource={dataSource}
          loading={loading}
          rowKey={(r) => r.id || r._id}
        />
      </Card>

      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        centered
        width={600}
        destroyOnClose
      >
        <div className="bg-cyan-600 p-8 -m-6 mb-8 text-white rounded-t-[2rem]">
          <h2 className="text-2xl font-black italic">Register New Node</h2>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddWarehouse}
          initialValues={{ is_active: true }}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="name"
              label="Site Name"
              rules={[{ required: true }]}
            >
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item name="type" label="Type" rules={[{ required: true }]}>
              <Input className="h-12 rounded-xl" />
            </Form.Item>
          </div>
          <Form.Item
            name="location"
            label="Location"
            rules={[{ required: true }]}
          >
            <Input className="h-12 rounded-xl" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="contact_person" label="Contact Person">
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item name="contact_phone" label="Phone">
              <Input className="h-12 rounded-xl" />
            </Form.Item>
          </div>
          <Form.Item name="contact_email" label="Email">
            <Input className="h-12 rounded-xl" />
          </Form.Item>
          <Form.Item name="is_active" label="Status" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={submitting}
            className="w-full h-14 bg-cyan-600 rounded-2xl font-black uppercase"
          >
            <Save /> AUTHORIZE NODE
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default WarehouseList;
