import React, { useState } from "react";
import { Form, Input, Button, Checkbox, message, Card } from "antd";
import { User, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/slices/authSlice"; // Redux Action
import apiClient from "../client/API"; //
import Logo from "../assets/icon.png"; //

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Login handler logic
  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Backend API call
      const response = await apiClient.post("/v1/api/auth/login", {
        email: values.email,
        password: values.password,
      });

      if (response.data.success) {
        message.success("Login Successful! Welcome back.");

        // Redux store mein data save karein (Slice automatically localStorage handle karega)
        dispatch(
          setCredentials({
            user: response.data.user,
            token: response.data.token,
          }),
        );

        // Dashboard par navigate karein
        navigate("/app");
      }
    } catch (error) {
      console.error("Login Error:", error);
      message.error(
        error.response?.data?.message ||
          "Invalid credentials. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F8FAFC] p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-cyan-100/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>

      <Card className="w-full max-w-[450px] rounded-[2.5rem] border-none shadow-2xl shadow-cyan-100/50 overflow-hidden relative z-10 p-4 sm:p-8">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center shadow-xl mb-6 transform -rotate-6">
            <img
              src={Logo}
              alt="Star ERP Logo"
              className="w-12 h-12 object-contain"
            />
          </div>
          <h1 className="text-3xl font-black text-gray-800 italic tracking-tighter uppercase">
            Star <span className="text-cyan-600">ERP</span>
          </h1>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">
            Enterprise Resource Planning System
          </p>
        </div>

        <Form
          name="login_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
          size="large"
          className="space-y-2"
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Enter a valid email address!" },
            ]}
          >
            <Input
              prefix={<User size={18} className="text-gray-400 mr-2" />}
              placeholder="Email Address"
              className="rounded-2xl h-14 border-gray-100 bg-gray-50/50 hover:bg-white focus:bg-white transition-all font-medium"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please enter your password!" }]}
          >
            <Input.Password
              prefix={<Lock size={18} className="text-gray-400 mr-2" />}
              placeholder="Password"
              className="rounded-2xl h-14 border-gray-100 bg-gray-50/50 hover:bg-white focus:bg-white transition-all font-medium"
            />
          </Form.Item>

          <div className="flex justify-between items-center mb-6 px-1">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Remember me
              </Checkbox>
            </Form.Item>
            <a
              href="/reset-password"
              onClick={(e) => {
                e.preventDefault();
                navigate("/reset-password");
              }}
              className="text-xs font-bold text-cyan-600 uppercase tracking-wider hover:text-cyan-700"
            >
              Forgot Password?
            </a>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full h-14 rounded-2xl bg-cyan-600 hover:bg-cyan-700! border-none shadow-lg shadow-cyan-200 font-black italic uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
            >
              Secure Login <ArrowRight size={18} />
            </Button>
          </Form.Item>
        </Form>

        <div className="mt-8 pt-6 border-t border-gray-50 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-[9px] font-bold uppercase tracking-widest">
            <ShieldCheck size={14} className="text-green-500" />
            End-to-End Encrypted Session
          </div>
        </div>
      </Card>

      {/* Footer Branding */}
      <div className="absolute bottom-6 text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">
        © 2026 Star Multiventure Pvt Ltd
      </div>
    </div>
  );
};

export default LoginPage;
