import React, { useState, useEffect, useCallback } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  DatePicker,
  Card,
  Statistic,
  message,
  Row,
  Col,
} from "antd";
import {
  FileSpreadsheet,
  FileText,
  CalendarDays,
  Users,
  IndianRupee,
  Download,
  TrendingUp,
} from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import dayjs from "dayjs";
import apiClient from "../../client/API"; //

const MonthlyReport = () => {
  const [selectedMonth, setSelectedMonth] = useState(dayjs());
  const [loading, setLoading] = useState(false);
  const [payrollData, setPayrollData] = useState([]);

  // 1. Fetch Payroll Data
  const fetchPayroll = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(
        `/v2/api/attendance/monthly-payroll-report?month=${selectedMonth.format("YYYY-MM")}`,
      );
      const data = Array.isArray(response.data?.payroll)
        ? response.data.payroll
        : [];
      setPayrollData(data);
    } catch (error) {
      message.error("Payroll data fetch karne mein error aayi");
      setPayrollData([]);
    } finally {
      setLoading(false);
    }
  }, [selectedMonth]);

  useEffect(() => {
    fetchPayroll();
  }, [fetchPayroll]);

  // 2. Calculation Logic
  const totalPayout = payrollData.reduce(
    (sum, emp) => sum + (Number(emp.payableAmount) || 0),
    0,
  );
  const avgAttendance =
    payrollData.length > 0
      ? Math.round(
          payrollData.reduce(
            (sum, emp) => sum + (emp.present / emp.workingDays) * 100,
            0,
          ) / payrollData.length,
        )
      : 0;

  // 3. Export Functions
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(payrollData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Payroll");
    XLSX.writeFile(
      wb,
      `Payroll_Report_${selectedMonth.format("MMM_YYYY")}.xlsx`,
    );
  };

  const exportToPDF = () => {
    const doc = new jsPDF("l", "mm", "a4");
    doc.setFontSize(18);
    doc.text(
      `Monthly Payroll Report - ${selectedMonth.format("MMMM YYYY")}`,
      14,
      15,
    );
    const columns = [
      "Code",
      "Name",
      "Working Days",
      "Present",
      "Absent",
      "Salary",
    ];
    const rows = payrollData.map((emp) => [
      emp.empCode,
      emp.empName,
      emp.workingDays,
      emp.present,
      emp.absent,
      `Rs.${emp.payableAmount}`,
    ]);
    doc.autoTable({ head: [columns], body: rows, startY: 25, theme: "grid" });
    doc.save(`Payroll_${selectedMonth.format("MMM_YYYY")}.pdf`);
  };

  const columns = [
    {
      title: "EMP CODE",
      dataIndex: "empCode",
      key: "empCode",
      render: (t) => (
        <span className="font-black text-cyan-700 italic">{t}</span>
      ),
    },
    {
      title: "NAME",
      dataIndex: "empName",
      key: "empName",
      render: (t) => (
        <span className="font-bold text-gray-700 uppercase text-xs">{t}</span>
      ),
    },
    { title: "WORKING DAYS", dataIndex: "workingDays", align: "center" },
    {
      title: "PRESENT",
      dataIndex: "present",
      align: "center",
      render: (v) => (
        <Tag color="cyan" className="font-bold">
          {v}
        </Tag>
      ),
    },
    {
      title: "ABSENT",
      dataIndex: "absent",
      align: "center",
      render: (v) => <span className="text-red-500 font-bold">{v}</span>,
    },
    {
      title: "PAYABLE AMOUNT",
      dataIndex: "payableAmount",
      render: (v) => (
        <span className="font-black text-gray-800 italic">
          ₹{Number(v)?.toLocaleString("en-IN") || 0}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Card */}
      <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 p-2">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-cyan-50 rounded-2xl text-cyan-600">
              <CalendarDays size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-black italic uppercase tracking-tighter text-gray-800">
                Payroll Intelligence
              </h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                {selectedMonth.format("MMMM YYYY")} Financial Overview
              </p>
            </div>
          </div>

          <Space size="middle">
            <DatePicker
              picker="month"
              value={selectedMonth}
              onChange={(date) => date && setSelectedMonth(date)}
              allowClear={false}
              className="h-12 rounded-xl border-gray-100"
            />
            <Button
              icon={<FileSpreadsheet size={18} />}
              onClick={exportToExcel}
              className="h-12 px-6 bg-emerald-600 hover:bg-emerald-700! text-white border-none rounded-xl font-bold uppercase text-[10px] tracking-widest"
            >
              EXCEL
            </Button>
            <Button
              icon={<FileText size={18} />}
              onClick={exportToPDF}
              className="h-12 px-6 bg-red-500 hover:bg-red-600! text-white border-none rounded-xl font-bold uppercase text-[10px] tracking-widest"
            >
              PDF
            </Button>
          </Space>
        </div>
      </Card>

      {/* Stats Section */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card className="rounded-[2rem] border-none shadow-sm">
            <Statistic
              title={
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest italic">
                  Total Workforce
                </span>
              }
              value={payrollData.length}
              prefix={<Users size={20} className="text-cyan-600 mr-2" />}
              valueStyle={{ fontWeight: 900, color: "#111827" }}
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card className="rounded-[2rem] border-none shadow-sm">
            <Statistic
              title={
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest italic">
                  Avg. Attendance
                </span>
              }
              value={avgAttendance}
              suffix="%"
              prefix={
                <TrendingUp size={20} className="text-emerald-500 mr-2" />
              }
              valueStyle={{ fontWeight: 900, color: "#10b981" }}
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card className="rounded-[2rem] border-none shadow-sm">
            <Statistic
              title={
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest italic">
                  Total Payout
                </span>
              }
              value={totalPayout}
              prefix={<IndianRupee size={20} className="text-cyan-600 mr-2" />}
              valueStyle={{ fontWeight: 900, color: "#0891b2" }}
              formatter={(val) => `₹${val.toLocaleString("en-IN")}`}
            />
          </Card>
        </Col>
      </Row>

      {/* Table Section */}
      <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
        <Table
          dataSource={payrollData}
          columns={columns}
          pagination={false}
          rowKey="empId"
          loading={loading}
          className="custom-dashboard-table"
        />
      </Card>
    </div>
  );
};

export default MonthlyReport;
