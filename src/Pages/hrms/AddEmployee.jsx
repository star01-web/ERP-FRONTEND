import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Briefcase,
  Hash,
  IndianRupee,
  Save,
  Eye,
  EyeOff,
  ChevronDown,
  Loader2,
  UserPlus,
  ShieldCheck,
  LayoutGrid,
} from "lucide-react";
import { message, Select, Input, Button, Card, Divider } from "antd"; // Professional feedback
import { useSelector } from "react-redux"; // Redux integration
import apiClient from "../../client/API"; // Centralized API

// Reusable Input Component with Star ERP Theme
const FormField = ({ label, icon, children }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-[0.1em]">
      {label}
    </label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-cyan-600 transition-colors z-10 pointer-events-none">
        {icon}
      </div>
      {children}
    </div>
  </div>
);

const AddEmployee = () => {
  // 1. Redux Store se User Info (Audit purpose ke liye)
  const { user: currentUser } = useSelector((state) => state.auth);

  // 2. Local State Management
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    phone: "",
    address: "",
    emp_code: "",
    department: "",
    position: "",
    monthly_wages: "",
    location_id: "",
    role: "Employee",
    supervisor_id: "",
  });

  const [metadata, setMetadata] = useState({
    locations: [],
    supervisors: [],
    loading: true,
    submitting: false,
    showPassword: false,
  });

  // 3. Initial Data Fetching (Locations & Supervisors)
  const fetchInitialData = useCallback(async () => {
    try {
      const [locRes, supRes] = await Promise.all([
        apiClient.get("/v2/api/office-location/get-all-locations"),
        apiClient.get("/v2/api/employee/get-all-employees"),
      ]);

      setMetadata((prev) => ({
        ...prev,
        locations: locRes.data?.locations || locRes.data || [],
        supervisors: supRes.data?.employees || supRes.data || [],
        loading: false,
      }));
    } catch (error) {
      message.error("System metadata fetch karne mein error aayi.");
      setMetadata((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  // 4. Input Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 5. Submit Logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMetadata((prev) => ({ ...prev, submitting: true }));

    try {
      const payload = {
        ...formData,
        monthly_wages: parseFloat(formData.monthly_wages) || 0,
        supervisor_id: formData.supervisor_id || null,
        created_by: currentUser?.id, // Redux store se user tracking
      };

      const response = await apiClient.post(
        "/v2/api/employee/create-employee",
        payload,
      );

      if (response.data.success) {
        message.success("Employee data secured in system!");
        setFormData({
          name: "",
          email: "",
          username: "",
          password: "",
          phone: "",
          address: "",
          emp_code: "",
          department: "",
          position: "",
          monthly_wages: "",
          location_id: "",
          role: "Employee",
          supervisor_id: "",
        });
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Failed to add employee");
    } finally {
      setMetadata((prev) => ({ ...prev, submitting: false }));
    }
  };

  return (
    <div className="w-full p-4 sm:p-8 bg-[#F8FAFC] min-h-screen">
      <Card className="max-w-6xl mx-auto rounded-[2.5rem] border-none shadow-2xl shadow-cyan-100/50 overflow-hidden p-0">
        {/* Modern Industrial Header */}
        <div className="bg-cyan-600 p-10 text-white flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black flex items-center gap-4 italic uppercase tracking-tighter">
              <UserPlus size={32} className="text-cyan-200" /> Employee
              Registration
            </h2>
            <p className="text-cyan-100 text-[10px] font-bold uppercase tracking-[0.2em] mt-3 ml-12 opacity-80">
              System Access Control & HRMS Profile Creation
            </p>
          </div>
          <div className="hidden md:block">
            <ShieldCheck size={48} className="text-cyan-400 opacity-30" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 sm:p-14">
          {/* SECTION 01: PERSONAL PROFILE */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-10">
              <span className="h-8 w-8 bg-cyan-600 text-white flex items-center justify-center rounded-xl font-black text-xs italic shadow-lg shadow-cyan-100">
                01
              </span>
              <h3 className="text-gray-800 font-black uppercase text-sm tracking-[0.2em] italic">
                Personal Credentials
              </h3>
              <div className="flex-1 h-[1px] bg-gray-100"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              <FormField label="Full Identity Name" icon={<User size={18} />}>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="VIJAY YADAV"
                  className="erp-input"
                />
              </FormField>

              <FormField label="Official Email" icon={<Mail size={18} />}>
                <Input
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  placeholder="vijay@starerp.com"
                  className="erp-input"
                />
              </FormField>

              <FormField label="Communication Line" icon={<Phone size={18} />}>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 81091XXXXX"
                  className="erp-input"
                />
              </FormField>

              <FormField label="System Username" icon={<Hash size={18} />}>
                <Input
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="v_yadav_04"
                  className="erp-input"
                />
              </FormField>

              <FormField label="Initial Password" icon={<Lock size={18} />}>
                <Input.Password
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  iconRender={(visible) =>
                    visible ? <Eye size={18} /> : <EyeOff size={18} />
                  }
                  placeholder="••••••••"
                  className="erp-input h-[46px]"
                />
              </FormField>

              <FormField label="Operational Base" icon={<MapPin size={18} />}>
                <Select
                  className="w-full h-[46px]"
                  placeholder="Select Location"
                  value={formData.location_id || undefined}
                  onChange={(val) => handleSelectChange("location_id", val)}
                  options={metadata.locations.map((l) => ({
                    label: l.locationName,
                    value: l.id,
                  }))}
                />
              </FormField>
            </div>

            <div className="mt-10">
              <FormField
                label="Residential Details"
                icon={<MapPin size={18} />}
              >
                <Input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Full address string..."
                  className="erp-input"
                />
              </FormField>
            </div>
          </div>

          {/* SECTION 02: PROFESSIONAL DETAILS */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-10">
              <span className="h-8 w-8 bg-gray-800 text-white flex items-center justify-center rounded-xl font-black text-xs italic shadow-lg shadow-gray-200">
                02
              </span>
              <h3 className="text-gray-800 font-black uppercase text-sm tracking-[0.2em] italic">
                Work & Hierarchy
              </h3>
              <div className="flex-1 h-[1px] bg-gray-100"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              <FormField label="Employee UID" icon={<Briefcase size={18} />}>
                <Input
                  name="emp_code"
                  value={formData.emp_code}
                  onChange={handleInputChange}
                  placeholder="SS-0041"
                  className="erp-input"
                />
              </FormField>

              <FormField label="Reporting Manager" icon={<User size={18} />}>
                <Select
                  className="w-full h-[46px]"
                  placeholder="Select Supervisor"
                  value={formData.supervisor_id || undefined}
                  onChange={(val) => handleSelectChange("supervisor_id", val)}
                  options={metadata.supervisors.map((s) => ({
                    label: `${s.name} (${s.emp_code})`,
                    value: s.employee_master_id,
                  }))}
                />
              </FormField>

              <FormField
                label="Department"
                icon={<LayoutGrid size={18} className="text-gray-400" />}
              >
                <Select
                  className="w-full h-[46px]"
                  placeholder="Select Dept"
                  value={formData.department || undefined}
                  onChange={(val) => handleSelectChange("department", val)}
                  options={[
                    "Technical",
                    "HR",
                    "Sales",
                    "Admin",
                    "Accounts",
                  ].map((d) => ({ label: d, value: d }))}
                />
              </FormField>

              <FormField label="Current Designation" icon={<User size={18} />}>
                <Input
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  placeholder="Office Boy / Manager"
                  className="erp-input"
                />
              </FormField>

              <FormField
                label="Monthly Compensation"
                icon={<IndianRupee size={18} />}
              >
                <Input
                  name="monthly_wages"
                  type="number"
                  value={formData.monthly_wages}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  className="erp-input"
                />
              </FormField>

              <FormField
                label="Privilege Level"
                icon={<ShieldCheck size={18} className="text-gray-400" />}
              >
                <Select
                  className="w-full h-[46px]"
                  value={formData.role}
                  onChange={(val) => handleSelectChange("role", val)}
                  options={["Employee", "Admin", "HR", "Inventory_Manager"].map(
                    (r) => ({ label: r, value: r }),
                  )}
                />
              </FormField>
            </div>
          </div>

          {/* SUBMIT SECTION */}
          <div className="flex justify-end pt-10 border-t border-gray-50">
            <Button
              type="primary"
              htmlType="submit"
              loading={metadata.submitting}
              className="h-16 px-16 bg-cyan-600 hover:bg-cyan-700! rounded-2xl border-none shadow-xl shadow-cyan-100 font-black italic uppercase tracking-[0.2em] flex items-center gap-3 transition-all active:scale-95"
            >
              {!metadata.submitting && <Save size={20} />}
              Authorize & Save Profile
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddEmployee;
