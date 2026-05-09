import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInventoryData } from "../../store/slices/inventorySlice.js";
import * as XLSX from "xlsx"; // Audit report ke liye
import {
  Box,
  Package,
  AlertTriangle,
  Home,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  Activity,
} from "lucide-react";
import { Card, Table, Tag, Row, Col, Button, message } from "antd";

// Reusable StatCard Component
const StatCard = ({ title, value, icon, color, subValue }) => (
  <Card className="rounded-[2rem] border-none shadow-sm h-full relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-20 h-20 ${color} opacity-5 rounded-full -mr-6 -mt-6 transition-transform group-hover:scale-110`}></div>
    <div className="flex justify-between items-start relative z-10">
      <div className="space-y-2">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">{title}</p>
        <h3 className="text-3xl font-black text-gray-800 tracking-tighter">{value}</h3>
        {subValue && <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{subValue}</span>}
      </div>
      <div className={`p-4 rounded-2xl ${color.replace("bg-", "bg-opacity-10 text-")} shadow-sm`}>{icon}</div>
    </div>
  </Card>
);

const InventoryDashboard = () => {
  const dispatch = useDispatch();
  
  // Redux Store se data nikaalna
  const { summary, movements, loading } = useSelector((state) => state.inventory);
  const { user } = useSelector((state) => state.auth);

  // Initial Data Fetch
  useEffect(() => {
    dispatch(fetchInventoryData());
  }, [dispatch]);

  // Excel Audit Report Function
  const handleGenerateAudit = () => {
    if (movements.length === 0) return message.warning("No data available to export");
    
    const worksheet = XLSX.utils.json_to_sheet(movements);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventory_Audit");
    XLSX.writeFile(workbook, `Inventory_Audit_${new Date().toLocaleDateString()}.xlsx`);
    message.success("Audit Report Generated!");
  };

  const columns = [
    {
      title: "ITEM",
      dataIndex: "item",
      key: "item",
      render: (t) => <span className="font-bold text-gray-700 text-xs uppercase italic">{t}</span>,
    },
    {
      title: "TYPE",
      dataIndex: "type",
      key: "type",
      render: (type) => (
        <Tag color={type === "INWARD" ? "cyan" : "orange"} className="rounded-md font-black text-[9px] uppercase italic">
          {type}
        </Tag>
      ),
    },
    {
      title: "QTY",
      dataIndex: "qty",
      key: "qty",
      render: (q) => <span className="font-black text-gray-800">±{(q ?? 0).toLocaleString()}</span>,
    },
    {
      title: "TIME",
      dataIndex: "time",
      key: "time",
      render: (t) => <span className="text-[10px] text-gray-400 font-bold">{t}</span>,
    },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-800 italic uppercase tracking-tighter">
            Inventory <span className="text-cyan-600">Dynamics</span>
          </h1>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">
            Real-time Logistics • Active Session: {user?.name || "Unauthorized"}
          </p>
        </div>
        <Button 
          onClick={handleGenerateAudit}
          className="h-11 px-6 bg-cyan-600 hover:bg-cyan-700 text-white border-none rounded-xl font-black italic uppercase text-xs tracking-widest shadow-lg shadow-cyan-100 transition-all active:scale-95"
        >
          GENERATE AUDIT <Activity size={14} className="ml-2" />
        </Button>
      </div>

      {/* Stats Grid */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Global Stock"
            value={summary.totalStock?.toLocaleString() || "0"}
            icon={<Package size={24} />}
            color="bg-cyan-600"
            subValue="Total Units on Hand"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Critical Alert"
            value={summary.alerts?.toString().padStart(2, '0') || "00"}
            icon={<AlertTriangle size={24} />}
            color="bg-red-500"
            subValue="Stock reaching reorder point"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Warehouses"
            value={summary.warehouses?.toString().padStart(2, '0') || "00"}
            icon={<Home size={24} />}
            color="bg-purple-600"
            subValue="Active Nodes in Network"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            title="Value"
            value={`₹${summary.netWorth || "0"}M`}
            icon={<Box size={24} />}
            color="bg-emerald-500"
            subValue="Estimated Asset Valuation"
          />
        </Col>
      </Row>

      {/* Bottom Section: Table & Controls */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden p-0 h-full min-h-[400px]">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center">
              <h4 className="text-sm font-black text-gray-800 uppercase italic tracking-widest flex items-center gap-2">
                <Clock size={18} className="text-cyan-600" /> Recent Movements
              </h4>
              <Tag color="default" className="border-none bg-gray-100 text-[9px] font-bold">LIVE FEED</Tag>
            </div>
            <Table
              columns={columns}
              dataSource={movements}
              pagination={{ pageSize: 5 }}
              loading={loading}
              rowKey={(record) => record.id || record.key}
              className="px-4"
            />
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card className="rounded-[2.5rem] border-none shadow-sm bg-gray-900 text-white p-8 h-full">
            <div className="mb-8">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] italic text-cyan-400">
                Stock Control
              </h4>
              <p className="text-gray-500 text-[9px] mt-1">Perform manual inventory adjustments</p>
            </div>
            
            <div className="space-y-4">
              <Button
                ghost
                block
                className="h-14 rounded-2xl border-gray-700 hover:border-cyan-500 hover:text-cyan-400 text-xs font-black italic uppercase flex items-center justify-between px-6 transition-all"
              >
                Record Inward <ArrowDownLeft size={16} />
              </Button>
              <Button
                ghost
                block
                className="h-14 rounded-2xl border-gray-700 hover:border-orange-500 hover:text-orange-400 text-xs font-black italic uppercase flex items-center justify-between px-6 transition-all"
              >
                Record Outward <ArrowUpRight size={16} />
              </Button>
              
              <div className="pt-8 border-t border-gray-800 mt-4">
                <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase italic">
                  <span>System Health</span>
                  <span className="text-emerald-500">Optimized</span>
                </div>
                <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[85%] rounded-full"></div>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default InventoryDashboard;