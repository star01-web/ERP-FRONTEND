import React, { useState, useEffect, useCallback } from "react";
import {
  Table,
  Input,
  Popconfirm,
  Form,
  Space,
  Select,
  Typography,
  message,
  Card,
  Tag,
} from "antd";
import { Trash2, Edit, Save, X, User, Search, RefreshCw } from "lucide-react";
import apiClient from "../../client/API"; //

const ManageEmployee = () => {
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingKey, setEditingKey] = useState("");
  const [searchText, setSearchText] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [empRes, locRes] = await Promise.all([
        apiClient.get("/v2/api/employee/get-all-employees"),
        apiClient.get("/v2/api/office-location/get-all-locations"),
      ]);
      const employees = empRes.data.employees || [];
      setDataSource(
        employees
          .map((emp) => ({ ...emp, key: emp.employee_master_id }))
          .reverse(),
      );
    } catch (error) {
      message.error("Data fetch error!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const isEditing = (record) => record.key === editingKey;

  const save = async (key) => {
    try {
      const row = await form.validateFields();
      setLoading(true);
      await apiClient.put(`/v2/api/employee/update-employee/${key}`, row);
      message.success("Employee updated!");
      setEditingKey("");
      fetchData();
    } catch (err) {
      message.error("Update failed!");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: "CODE",
      dataIndex: "emp_code",
      width: 120,
      render: (t) => (
        <span className="font-black text-cyan-600 italic">{t}</span>
      ),
    },
    {
      title: "NAME",
      dataIndex: "name",
      editable: true,
      render: (t) => <span className="font-bold text-gray-700">{t}</span>,
    },
    {
      title: "ROLE",
      dataIndex: "role",
      render: (r) => <Tag color="blue">{r}</Tag>,
    },
    {
      title: "ACTIONS",
      render: (_, record) => {
        const editable = isEditing(record);
        return editable ? (
          <Space>
            <Typography.Link
              onClick={() => save(record.key)}
              className="text-green-600 font-bold"
            >
              Save
            </Typography.Link>
            <a onClick={() => setEditingKey("")} className="text-gray-400">
              Cancel
            </a>
          </Space>
        ) : (
          <Space size="middle">
            <Edit
              size={18}
              className="text-cyan-600 cursor-pointer"
              onClick={() => {
                form.setFieldsValue({ ...record });
                setEditingKey(record.key);
              }}
            />
            <Popconfirm
              title="Delete?"
              onConfirm={() => message.info("Delete triggered")}
            >
              <Trash2 size={18} className="text-red-500 cursor-pointer" />
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  return (
    <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
      <div className="p-4 border-b flex justify-between items-center bg-gray-50/50">
        <h2 className="text-sm font-black uppercase italic tracking-widest text-gray-700">
          Staff Directory
        </h2>
        <Input
          prefix={<Search size={16} />}
          placeholder="Search staff..."
          className="w-64 rounded-xl"
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>
      <Form form={form} component={false}>
        <Table
          dataSource={dataSource.filter((i) =>
            i.name.toLowerCase().includes(searchText.toLowerCase()),
          )}
          columns={columns}
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Form>
    </Card>
  );
};

export default ManageEmployee;
