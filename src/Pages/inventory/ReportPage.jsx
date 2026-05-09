import React, { useState, useMemo, useEffect } from "react";
import { Card, Button, Table, Input, message, Space } from "antd";
import { Search, FileText, FileSpreadsheet, Database } from "lucide-react";
import debounce from "lodash/debounce";
import exportFromJSON from 'export-from-json';
import apiClient from "../../client/API"; // Aapka API client

const StockReport = () => {
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Debounce: User typing ke 500ms baad hi state update hogi
  const debouncedSearch = useMemo(
    () => debounce((value) => setSearchTerm(value), 500),
    []
  );

  useEffect(() => {
    fetchStockData();
  }, []);

  const fetchStockData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get("/v2/api/inventory/get-all-products");
      setReportData(response.data.products || []);
    } catch (error) {
      message.error("Failed to fetch stock data");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: "SKU CODE", dataIndex: "sku_code", render: (s) => <span className="font-black text-cyan-600 italic">{s}</span> },
    { title: "PRODUCT NAME", dataIndex: "name", render: (n) => <span className="font-bold text-gray-800 uppercase">{n}</span> },
    { title: "CATEGORY", dataIndex: "category" },
    { title: "AVAILABLE STOCK", dataIndex: "current_stock", render: (s) => <span className="font-black text-gray-700">{s} units</span> },
  ];

  const handleExport = (format) => {
    if (reportData.length === 0) return message.warning("No data to export!");
    const fileName = 'Stock_Available_Report';
    if (format === 'excel') {
      exportFromJSON({ data: reportData, fileName, exportType: 'xls' });
      message.success("Exported to EXCEL!");
    } else {
      // PDF export using jsPDF
      import('jspdf').then(({ default: jsPDF }) => {
        import('jspdf-autotable').then(() => {
          const doc = new jsPDF();
          doc.text("Available Stock Report", 14, 16);
          doc.autoTable({
            head: [["SKU Code", "Product Name", "Category", "Available Stock"]],
            body: reportData.map((item) => [
              item.sku_code || "",
              item.name || "",
              item.category || "",
              `${item.current_stock ?? 0} units`,
            ]),
            startY: 22,
          });
          doc.save(`${fileName}.pdf`);
          message.success("Exported to PDF!");
        });
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="rounded-[2.5rem] border-none shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-600 rounded-2xl text-white"><Database size={24} /></div>
            <div>
              <h2 className="text-2xl font-black italic uppercase">Available Stock</h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Real-time Inventory Analytics</p>
            </div>
          </div>
          <Space>
            <Input 
              prefix={<Search size={16} className="text-gray-400"/>} 
              placeholder="Search SKU..." 
              onChange={(e) => debouncedSearch(e.target.value)}
              className="h-12 w-64 rounded-xl"
            />
            <Button onClick={() => handleExport("pdf")} className="h-12 rounded-xl"><FileText size={16}/> PDF</Button>
            <Button onClick={() => handleExport("excel")} className="h-12 rounded-xl bg-green-50 text-green-700 border-green-200"><FileSpreadsheet size={16}/> EXCEL</Button>
          </Space>
        </div>
      </Card>

      <Card className="rounded-[2.5rem] border-none shadow-sm p-0 overflow-hidden">
        <Table 
          columns={columns} 
          dataSource={reportData.filter(item => 
            item.sku_code?.toLowerCase().includes(searchTerm.toLowerCase())
          )} 
          loading={loading} 
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default StockReport;