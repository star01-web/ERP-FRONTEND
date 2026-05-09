import React from "react";
import { Card } from "antd";
import { Users } from "lucide-react";

const CustomerList = () => {
  return (
    <div className="space-y-6">
      <Card className="rounded-[2.5rem] border-none shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-600 rounded-2xl text-white">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black italic uppercase">Customer List</h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Customer Management
            </p>
          </div>
        </div>
      </Card>
      <Card className="rounded-[2.5rem] border-none shadow-sm">
        <p className="text-gray-400 text-center py-12 font-bold uppercase tracking-widest text-sm">
          Customer module coming soon
        </p>
      </Card>
    </div>
  );
};

export default CustomerList;
