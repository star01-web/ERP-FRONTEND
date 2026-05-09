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
  message,
  Select,
  Popconfirm,
  Switch,
} from "antd";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Users,
  Save,
  Briefcase,
} from "lucide-react";
import {
  fetchPartners,
  addPartner,
  deletePartner,
  clearError,
} from "../../store/slices/partnerSlice";

const PartnerList = () => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();
  // Redux se data aur errors access kar rahe hain
  const {
    items: dataSource,
    loading,
    error,
  } = useSelector((state) => state.partners);

  // 1. Fetch data on mount (Dependency array [] ka dhyaan rakhein)
  useEffect(() => {
    dispatch(fetchPartners());
  }, [dispatch]);

  // 2. Global Error Handling
  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleAddPartner = async (values) => {
    setSubmitting(true);
    try {
      await dispatch(addPartner(values)).unwrap();
      message.success("Partner successfully registered!");
      handleCancel();
    } catch (err) {
      // Error Redux slice handle kar lega
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deletePartner(id)).unwrap();
      message.success("Partner removed successfully");
    } catch (err) {
      // Error Redux slice handle kar lega
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "PARTNER NAME",
      dataIndex: "name",
      render: (n) => (
        <span className="font-black text-cyan-600 uppercase text-xs">{n}</span>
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
      title: "CONTACT INFO",
      render: (_, record) => (
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-gray-800">
            {record.contact_person || "N/A"}
          </span>
          <span className="text-[9px] text-gray-400">
            {record.phone || "No Phone"}
          </span>
        </div>
      ),
    },
    {
      title: "GST NUMBER",
      dataIndex: "gst_number",
      render: (gst) => (
        <span className="text-[10px] font-bold uppercase text-gray-500">
          {gst || "UNREGISTERED"}
        </span>
      ),
    },
    {
      title: "STATUS",
      dataIndex: "is_active",
      render: (active) => (
        <Tag
          color={active ? "cyan" : "red"}
          className="font-black text-[8px] uppercase"
        >
          {active ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "ACTION",
      render: (_, record) => (
        <Space size="middle">
          <Edit
            size={16}
            className="text-cyan-600 cursor-pointer"
            onClick={() => {
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Popconfirm
            title="Remove this partner?"
            onConfirm={() => handleDelete(record.id || record._id)}
          >
            <Trash2 size={16} className="text-red-400 cursor-pointer" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <Card className="rounded-[2.5rem] border-none shadow-sm">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-600 rounded-2xl text-white">
              <Users size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black italic uppercase">
                Partner <span className="text-cyan-600">Network</span>
              </h2>
            </div>
          </div>
          <Space>
            <Input
              prefix={<Search size={16} />}
              placeholder="Search Partner..."
              className="h-12 w-64 rounded-xl"
              onChange={(e) => setSearchText(e.target.value)}
            />
            <Button
              type="primary"
              onClick={() => setIsModalOpen(true)}
              className="h-12 bg-cyan-600 rounded-xl font-black uppercase text-xs"
            >
              <Plus size={18} /> ADD PARTNER
            </Button>
          </Space>
        </div>
      </Card>

      <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden p-0">
        <Table
          columns={columns}
          dataSource={
            Array.isArray(dataSource)
              ? dataSource.filter((i) =>
                  i.name?.toLowerCase().includes(searchText.toLowerCase()),
                )
              : []
          }
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
        width={600}
        destroyOnClose
        className="erp-modal"
      >
        <div className="bg-cyan-600 p-8 -m-6 mb-8 text-white rounded-t-[2rem]">
          <h2 className="text-2xl font-black italic flex items-center gap-3">
            <Briefcase size={28} /> Partner Entry
          </h2>
        </div>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddPartner}
          initialValues={{ is_active: true }}
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="name"
              label="Partner Name"
              rules={[{ required: true }]}
            >
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item
              name="type"
              label="Entity Type"
              rules={[{ required: true }]}
            >
              <Select className="h-12 w-full" placeholder="Select Entity Type">
                <Select.Option value="SUPPLIER">SUPPLIER</Select.Option>
                <Select.Option value="MANUFACTURER">MANUFACTURER</Select.Option>
                <Select.Option value="CUSTOMER">CUSTOMER</Select.Option>
                <Select.Option value="TRADER">TRADER</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="contact_person" label="Contact Person">
              <Input className="h-12 rounded-xl" />
            </Form.Item>
            <Form.Item name="phone" label="Phone">
              <Input className="h-12 rounded-xl" />
            </Form.Item>
          </div>
          <Form.Item name="gst_number" label="GST Number">
            <Input className="h-12 rounded-xl" />
          </Form.Item>
          <Form.Item name="address" label="Address">
            <Input.TextArea rows={3} className="rounded-xl" />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={submitting}
            className="w-full h-14 bg-cyan-600 rounded-2xl font-black uppercase"
          >
            <Save /> AUTHORIZE PARTNER
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default PartnerList;
