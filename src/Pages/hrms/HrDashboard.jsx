import React, { useState, useEffect } from "react";
import {
  Users,
  UserCheck,
  UserMinus,
  MapPin,
  TrendingUp,
  Calendar,
  Clock,
  ArrowRight,
  LayoutDashboard,
  Activity,
  Plus,
  FileText,
} from "lucide-react";
import { Card, Table, Tag, Button, message, Row, Col } from "antd";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import apiClient from "../../client/API"; //

// Stats Card Component for Dashboard
const StatCard = ({ title, value, icon, color, trend }) => (
  <Card className="rounded-[2rem] border-none shadow-sm hover:shadow-md transition-all group overflow-hidden relative h-full">
    <div
      className={`absolute top-0 right-0 w-24 h-24 ${color} opacity-5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-110`}
    ></div>
    <div className="flex items-start justify-between relative z-10">
      <div className="space-y-3">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] italic">
          {title}
        </p>
        <h3 className="text-3xl font-black text-gray-800 tracking-tighter">
          {value}
        </h3>
        {trend && (
          <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 uppercase tracking-widest">
            <TrendingUp size={12} /> {trend} Up today
          </div>
        )}
      </div>
      <div
        className={`p-4 rounded-2xl ${color.replace("bg-", "bg-opacity-10 text-")} shadow-sm`}
      >
        {icon}
      </div>
    </div>
  </Card>
);

const HrDashboard = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth); //
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    onLeave: 0,
    totalLocations: 0,
  });
  const [recentAttendance, setRecentAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetching live data from backend
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [empRes, locRes] = await Promise.all([
        apiClient.get("/v2/api/employee/get-all-employees"),
        apiClient.get("/v2/api/office-location/get-all-locations"),
      ]);

      const employees = empRes.data?.employees || [];
      const locations = locRes.data?.locations || [];

      setStats({
        totalEmployees: employees.length,
        activeEmployees: employees.length, // Logic update karein as per isActive flag
        onLeave: 0,
        totalLocations: locations.length,
      });

      // Dummy logic for display, integrate real attendance API here
      setRecentAttendance(
        employees.slice(0, 5).map((e) => ({
          key: e.employee_master_id,
          name: e.name,
          code: e.emp_code,
          time: "09:00 AM",
          status: "PRESENT",
        })),
      );
    } catch (error) {
      message.error("Dashboard data load nahi ho saka");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const columns = [
    {
      title: "EMPLOYEE",
      dataIndex: "name",
      render: (text, record) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600 font-black text-[10px]">
            {text.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-gray-800 m-0 text-xs uppercase italic">
              {text}
            </p>
            <p className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">
              {record.code}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "CHECK-IN",
      dataIndex: "time",
      render: (time) => (
        <span className="flex items-center gap-2 text-gray-500 font-bold text-[11px]">
          <Clock size={12} className="text-cyan-500" /> {time}
        </span>
      ),
    },
    {
      title: "STATUS",
      dataIndex: "status",
      render: (status) => (
        <Tag
          color="cyan"
          className="rounded-md border-none font-black text-[9px] uppercase italic tracking-wider px-3"
        >
          {status}
        </Tag>
      ),
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-white rounded-[1.5rem] shadow-sm border border-gray-100">
            <LayoutDashboard size={32} className="text-cyan-600" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-800 italic uppercase tracking-tighter">
              HR <span className="text-cyan-600">COMMAND</span> CENTER
            </h1>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.25em] mt-1">
              Welcome back, {user?.name || "Admin"} • System operational
            </p>
          </div>
        </div>

        <Button
          onClick={fetchDashboardData}
          type="primary"
          className="h-11 px-6 bg-cyan-600 hover:bg-cyan-700! border-none rounded-xl font-black italic uppercase text-xs tracking-widest flex items-center gap-2"
        >
          SYNC DATA <Activity size={14} />
        </Button>
      </div>

      {/* Statistics Grid */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Total Staff"
            value={stats.totalEmployees}
            icon={<Users size={24} />}
            color="bg-cyan-600"
            trend="+2"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="On Field"
            value={stats.activeEmployees}
            icon={<UserCheck size={24} />}
            color="bg-emerald-500"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Off Duty"
            value={stats.onLeave}
            icon={<UserMinus size={24} />}
            color="bg-orange-500"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Active Sites"
            value={stats.totalLocations}
            icon={<MapPin size={24} />}
            color="bg-purple-600"
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        {/* Recent Attendance */}
        <Col xs={24} lg={16}>
          <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden p-0 h-full">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h4 className="text-sm font-black text-gray-800 uppercase italic tracking-widest flex items-center gap-2">
                <Clock size={18} className="text-cyan-600" /> Site Activity Logs
              </h4>
              <Button
                onClick={() => navigate("/app/hrms/attendance/daily-report")}
                type="text"
                className="text-[10px] font-bold text-cyan-600 uppercase tracking-widest flex items-center gap-1 hover:text-cyan-700"
              >
                FULL LOGS <ArrowRight size={14} />
              </Button>
            </div>
            <Table
              columns={columns}
              dataSource={recentAttendance}
              pagination={false}
              loading={loading}
              className="custom-dashboard-table"
            />
          </Card>
        </Col>

        {/* Quick Hub */}
        <Col xs={24} lg={8}>
          <div className="space-y-6 h-full">
            <Card className="rounded-[2.5rem] border-none shadow-sm bg-gray-900 text-white p-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] italic text-cyan-400 mb-6">
                Action Hub
              </h4>
              <div className="space-y-4">
                <Button
                  onClick={() => navigate("/app/hrms/employees/add-employee")}
                  ghost
                  block
                  className="h-14 rounded-2xl border-gray-700 text-xs font-black italic uppercase tracking-widest hover:border-cyan-500 hover:text-cyan-500 transition-all flex items-center justify-between px-6"
                >
                  Add New Staff <Plus size={16} />
                </Button>
                <Button
                  onClick={() =>
                    navigate("/app/hrms/attendance/monthly-report")
                  }
                  ghost
                  block
                  className="h-14 rounded-2xl border-gray-700 text-xs font-black italic uppercase tracking-widest hover:border-cyan-500 hover:text-cyan-500 transition-all flex items-center justify-between px-6"
                >
                  Payroll Engine <FileText size={16} />
                </Button>
              </div>
            </Card>

            <Card className="rounded-[2.5rem] border-none shadow-sm p-8 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-600">
                <Calendar size={28} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                  Upcoming Audit
                </p>
                <p className="text-sm font-bold text-gray-800 uppercase mt-1">
                  Review Date: 15 April
                </p>
              </div>
            </Card>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default HrDashboard;
