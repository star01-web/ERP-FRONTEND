import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Button,
  Card,
  Tag,
  Drawer,
  Form,
  Select,
  InputNumber,
  Input,
  message,
  Row,
  Col,
  Typography,
  Space,
  Tooltip,
} from "antd";
import { Plus, Trash2, Save, PackageMinus } from "lucide-react";

// Actions import
import { fetchProducts } from "../../store/slices/productSlice";
import { fetchWarehouses } from "../../store/slices/warehouseSlice";
import { fetchPartners } from "../../store/slices/partnerSlice";
// Outward slice ke actions (FIXED IMPORT)
import {
  fetchOutwardTransactions,
  recordBulkOutward,
} from "../../store/slices/outwordSlice";

const { Text, Title, Paragraph } = Typography;

const OutwardList = () => {
  const [form] = Form.useForm();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  // Responsive Drawer Width
  const [drawerWidth, setDrawerWidth] = useState(800);

  const dispatch = useDispatch();

  // State outward slice se aayegi
  const { entries: transactions, loading } = useSelector(
    (state) => state.outward,
  );
  const { items: products } = useSelector((state) => state.products);
  const { items: warehouses } = useSelector((state) => state.warehouses);
  const { items: partners } = useSelector((state) => state.partners);

  // Screen size check karke Drawer width set karna
  useEffect(() => {
    const handleResize = () => {
      setDrawerWidth(window.innerWidth < 768 ? "100%" : 800);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchWarehouses());
    dispatch(fetchPartners());
    dispatch(fetchOutwardTransactions()); // Fetching Outward data
  }, [dispatch]);

  const handleBulkOutward = async (values) => {
    setConfirmLoading(true);
    try {
      const formattedItems = values.items.map((item) => ({
        ...item,
        partner_id: values.partnerId,
        invoice_no: values.invoiceNumber,
        entry_date: values.entryDate,
      }));

      await dispatch(recordBulkOutward(formattedItems)).unwrap();
      message.success("Bulk Outward Entry Successful!");
      setIsDrawerOpen(false);
      form.resetFields();
      dispatch(fetchOutwardTransactions());
    } catch (err) {
      message.error(err?.message || "Failed to record bulk entry");
    } finally {
      setConfirmLoading(false);
    }
  };

  // Table Columns Setup
  const columns = [
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "date",
      responsive: ["md"], // Mobile par hide hoga
      render: (d) => (
        <Text className="text-gray-500 whitespace-nowrap">
          {new Date(d).toLocaleDateString()}
        </Text>
      ),
    },
    {
      title: "Product Details",
      key: "product",
      render: (_, r) => (
        <Space direction="vertical" size={0}>
          <Text strong>{r.Product?.name || "N/A"}</Text>
          <Text type="secondary" style={{ fontSize: "12px" }}>
            ID: #{r.id ? r.id.slice(-6) : "N/A"}
          </Text>
        </Space>
      ),
    },
    {
      title: "Source Location",
      key: "warehouse",
      responsive: ["sm"], // Extra small screen par hide hoga
      render: (_, r) => (
        <Tag color="default" className="rounded-md px-2 border-gray-200">
          {r.Warehouse?.name || "N/A"}
        </Tag>
      ),
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      render: (q) => (
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-orange-500 hidden sm:block"></div>
          <Text className="font-bold text-gray-800 text-base md:text-lg">
            {q}
          </Text>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "type",
      responsive: ["md"],
      render: (t) => (
        <Tag
          color="orange"
          className="rounded-full px-4 font-medium uppercase text-[10px]"
        >
          {t || "OUTWARD"}
        </Tag>
      ),
    },
  ];

  return (
    <div className="p-4 md:p-8 bg-[#f8fafc] min-h-screen">
      {/* --- PAGE HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6 md:mb-8">
        <div>
          <Title
            level={2}
            className="m-0 font-black tracking-tight text-slate-800 text-2xl sm:text-3xl"
          >
            INVENTORY <span className="text-orange-500">OUTWARD</span>
          </Title>
          <Paragraph className="text-slate-500 m-0 text-xs sm:text-sm md:text-base">
            Manage and track your outgoing stock and dispatches
          </Paragraph>
        </div>
        <Button
          type="primary"
          size="large"
          onClick={() => setIsDrawerOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 h-12 w-full md:w-auto px-8 rounded-2xl shadow-lg shadow-orange-200 flex items-center justify-center border-none"
          icon={<Plus size={20} className="mr-2" />}
        >
          NEW DISPATCH
        </Button>
      </div>

      {/* --- DATA TABLE --- */}
      <Card className="rounded-2xl md:rounded-[2rem] border-none shadow-xl shadow-slate-200/60 overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <Table
            columns={columns}
            dataSource={transactions}
            loading={loading}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            className="custom-table whitespace-nowrap"
          />
        </div>
      </Card>

      {/* --- RESPONSIVE DRAWER --- */}
      <Drawer
        title={null}
        placement="right"
        width={drawerWidth}
        onClose={() => setIsDrawerOpen(false)}
        open={isDrawerOpen}
        closable={false}
        bodyStyle={{ padding: 0, backgroundColor: "#fafbfc" }}
      >
        {/* Drawer Custom Header */}
        <div className="p-5 md:p-6 bg-white border-b sticky top-0 z-20 flex justify-between items-center">
          <Space size="large">
            <div className="p-3 bg-orange-50 rounded-xl hidden sm:flex items-center justify-center">
              <PackageMinus className="text-orange-500" size={26} />
            </div>
            <div>
              <Title
                level={4}
                className="m-0 text-slate-800 text-lg md:text-xl font-bold"
              >
                Bulk Stock Outward
              </Title>
              <Text type="secondary" className="text-xs md:text-sm">
                Fill in the details to dispatch inventory
              </Text>
            </div>
          </Space>
          <Button
            type="text"
            shape="circle"
            icon={<X size={24} />}
            onClick={() => setIsDrawerOpen(false)}
            className="text-slate-500 hover:bg-slate-100"
          />
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleBulkOutward}
          className="p-4 md:p-8"
          initialValues={{ items: [{}] }}
          requiredMark="optional"
        >
          {/* --- TOP SECTION: VOUCHER / INVOICE DETAILS --- */}
          <div className="mb-6 bg-white p-4 md:p-6 border border-slate-200 rounded-2xl shadow-sm">
            <Row gutter={[20, 16]}>
              <Col xs={24} sm={12} md={8}>
                <Form.Item
                  label={
                    <>
                      <span className="text-red-500 mr-1">*</span>
                      <Text strong className="text-slate-700 text-sm">
                        Dispatch Date
                      </Text>
                    </>
                  }
                  name="entryDate"
                  rules={[{ required: true, message: "Required" }]}
                  className="mb-0"
                >
                  <Input
                    type="date"
                    size="large"
                    className="rounded-lg w-full border-slate-200"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item
                  label={
                    <>
                      <span className="text-red-500 mr-1">*</span>
                      <Text strong className="text-slate-700 text-sm">
                        Invoice/Challan No.
                      </Text>
                    </>
                  }
                  name="invoiceNumber"
                  rules={[{ required: true, message: "Required" }]}
                  className="mb-0"
                >
                  <Input
                    size="large"
                    placeholder="INV-001"
                    className="rounded-lg w-full border-slate-200"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={8}>
                <Form.Item
                  label={
                    <>
                      <span className="text-red-500 mr-1">*</span>
                      <Text strong className="text-slate-700 text-sm">
                        Customer
                      </Text>
                    </>
                  }
                  name="partnerId"
                  rules={[{ required: true, message: "Required" }]}
                  className="mb-0"
                >
                  <Select
                    placeholder="Select Customer"
                    size="large"
                    showSearch
                    className="rounded-lg w-full"
                  >
                    {partners?.map((p) => (
                      <Select.Option key={p.id} value={p.id}>
                        {p.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </div>
          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="px-4 text-xs font-bold tracking-widest text-slate-400 uppercase">
              Items Details
            </span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>
          {/* --- BOTTOM SECTION: DYNAMIC ITEMS --- */}
          <Form.List name="items">
            {(fields, { add, remove }) => (
              <div className="space-y-5">
                {fields.map(({ key, name, ...restField }, index) => (
                  <div
                    key={key}
                    className="relative p-5 border border-slate-200 shadow-sm rounded-2xl bg-white transition-all hover:border-orange-300 hover:shadow-md"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <Tag className="bg-orange-50 text-orange-600 border-none px-3 py-1 rounded-md font-bold m-0">
                        Item #{index + 1}
                      </Tag>
                      {fields.length > 1 && (
                        <Tooltip title="Remove item">
                          <Button
                            type="text"
                            danger
                            size="small"
                            shape="circle"
                            icon={<Trash2 size={18} />}
                            onClick={() => remove(name)}
                          />
                        </Tooltip>
                      )}
                    </div>

                    <Row gutter={[20, 16]}>
                      <Col xs={24} sm={24} md={10}>
                        <Form.Item
                          {...restField}
                          label={
                            <>
                              <span className="text-red-500 mr-1">*</span>
                              <span className="text-xs text-slate-500 font-medium">
                                Product
                              </span>
                            </>
                          }
                          name={[name, "productId"]}
                          rules={[{ required: true, message: "Required" }]}
                          className="mb-0"
                        >
                          <Select
                            showSearch
                            size="large"
                            placeholder="Select product..."
                            className="w-full"
                          >
                            {products?.map((p) => (
                              <Select.Option key={p.id} value={p.id}>
                                {p.name}
                              </Select.Option>
                            ))}
                          </Select>
                        </Form.Item>
                      </Col>

                      <Col xs={24} sm={12} md={8}>
                        <Form.Item
                          {...restField}
                          label={
                            <>
                              <span className="text-red-500 mr-1">*</span>
                              <span className="text-xs text-slate-500 font-medium">
                                Source Location
                              </span>
                            </>
                          }
                          name={[name, "warehouseId"]}
                          rules={[{ required: true, message: "Required" }]}
                          className="mb-0"
                        >
                          <Select
                            placeholder="Location"
                            size="large"
                            className="w-full"
                          >
                            {warehouses?.map((w) => (
                              <Select.Option key={w.id} value={w.id}>
                                {w.name}
                              </Select.Option>
                            ))}
                          </Select>
                        </Form.Item>
                      </Col>

                      <Col xs={24} sm={12} md={6}>
                        <Form.Item
                          {...restField}
                          label={
                            <>
                              <span className="text-red-500 mr-1">*</span>
                              <span className="text-xs text-slate-500 font-medium">
                                Quantity
                              </span>
                            </>
                          }
                          name={[name, "quantity"]}
                          rules={[{ required: true, message: "Required" }]}
                          className="mb-0"
                        >
                          <InputNumber
                            min={0.001}
                            size="large"
                            className="w-full rounded-lg"
                            placeholder="0.00"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </div>
                ))}

                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<Plus size={16} className="mr-2" />}
                  className="h-12 mt-2 rounded-xl border-slate-300 text-slate-600 font-medium flex items-center justify-center hover:text-orange-600 hover:border-orange-400 bg-white"
                >
                  ADD NEW ROW
                </Button>
              </div>
            )}
          </Form.List>
          <div className="mt-8 mb-4">
            <Form.Item
              label={
                <Text strong className="text-slate-700 text-sm">
                  Narration / Remarks
                </Text>
              }
              name="remarks"
            >
              <Input.TextArea
                placeholder="Add dispatch notes here..."
                rows={3}
                className="rounded-xl w-full border-slate-200"
              />
            </Form.Item>
          </div>
          <div className="h-32"></div> {/* Spacer for fixed footer */}
        </Form>

        {/* Floating Action Footer (Responsive) */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-5 bg-white border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-3 z-20">
          <Button
            size="large"
            className="w-full sm:w-40 h-12 rounded-lg font-bold border-slate-300 text-slate-600 hover:bg-slate-50"
            onClick={() => setIsDrawerOpen(false)}
          >
            DISCARD
          </Button>
          <Button
            type="primary"
            size="large"
            loading={confirmLoading}
            onClick={() => form.submit()}
            className="w-full sm:w-auto sm:px-10 h-12 bg-[#1677ff] hover:bg-blue-600 rounded-lg font-bold flex items-center justify-center shadow-md border-none"
          >
            <Save className="mr-2" size={18} /> COMPLETE DISPATCH
          </Button>
        </div>
      </Drawer>
    </div>
  );
};

// Simple Close Icon component
const X = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default OutwardList;
