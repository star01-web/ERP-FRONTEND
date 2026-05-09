import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  Input,
  DatePicker,
  message,
  Card,
} from "antd";
import { FileSpreadsheet, Search, Calendar, Clock } from "lucide-react";
import moment from "moment";
import apiClient from "../../client/API"; //

const DailyReport = () => {
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  const fetchAttendance = async (start, end) => {
    setLoading(true);
    try {
      const res = await apiClient.get(
        "/v2/api/attendance/full-attendance-report",
        { params: { startDate: start, endDate: end } },
      );
      setDataSource(res.data.attendance || []);
    } catch (e) {
      message.error("Report fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const today = moment().format("YYYY-MM-DD");
    fetchAttendance(today, today);
  }, []);

  const columns = [
    {
      title: "DATE",
      dataIndex: "date",
      render: (d) => moment(d).format("DD-MM-YYYY"),
    },
    {
      title: "NAME",
      dataIndex: "empName",
      render: (t) => <span className="font-bold text-gray-700">{t}</span>,
    },
    {
      title: "STATUS",
      dataIndex: "status",
      render: (s) => (
        <Tag color={s === "Present" ? "cyan" : "red"}>{s?.toUpperCase()}</Tag>
      ),
    },
    {
      title: "IN TIME",
      dataIndex: "checkIn",
      render: (t) => <span className="text-xs text-gray-400">{t}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-cyan-600 p-8 rounded-[2.5rem] text-white flex justify-between items-center shadow-lg shadow-cyan-100">
        <div>
          <h2 className="text-2xl font-black italic uppercase flex items-center gap-3">
            <Calendar size={24} /> Attendance Intelligence
          </h2>
          <p className="text-[10px] uppercase font-bold tracking-widest mt-1 opacity-80">
            Operational site activity logs
          </p>
        </div>
        <DatePicker.RangePicker
          className="rounded-xl h-12"
          onChange={(v) =>
            v &&
            fetchAttendance(
              v[0].format("YYYY-MM-DD"),
              v[1].format("YYYY-MM-DD"),
            )
          }
        />
      </div>
      <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
        <Table
          dataSource={dataSource}
          columns={columns}
          loading={loading}
          pagination={{ pageSize: 12 }}
        />
      </Card>
    </div>
  );
};

export default DailyReport;
