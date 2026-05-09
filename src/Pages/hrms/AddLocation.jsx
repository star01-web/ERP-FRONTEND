import React, { useState } from "react";
import { MapPin, Navigation, Target, Save, Loader2 } from "lucide-react";
import { Card, message, Button, Input, InputNumber, Form } from "antd";
import apiClient from "../../client/API"; //

const AddLocation = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await apiClient.post(
        "/v2/api/office-location/create-office-location",
        values,
      );
      message.success("Site registered successfully!");
      form.resetFields();
    } catch (e) {
      message.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-3xl mx-auto rounded-[2.5rem] border-none shadow-2xl shadow-cyan-100/50 overflow-hidden p-0">
      <div className="bg-cyan-600 p-10 text-white">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter flex items-center gap-4">
          <MapPin size={32} /> Register New Site
        </h2>
        <p className="text-[10px] font-bold uppercase tracking-widest mt-3 opacity-80 ml-12">
          Geofence Definition for attendance tracking
        </p>
      </div>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="p-10 space-y-6"
      >
        <Form.Item
          name="locationName"
          label="SITE NAME"
          rules={[{ required: true }]}
        >
          <Input
            className="h-12 rounded-xl"
            placeholder="e.g. Ambachauki Plant"
          />
        </Form.Item>
        <div className="grid grid-cols-2 gap-6">
          <Form.Item
            name="latitude"
            label="LATITUDE"
            rules={[{ required: true }]}
          >
            <InputNumber className="w-full h-12 rounded-xl pt-2" />
          </Form.Item>
          <Form.Item
            name="longitude"
            label="LONGITUDE"
            rules={[{ required: true }]}
          >
            <InputNumber className="w-full h-12 rounded-xl pt-2" />
          </Form.Item>
        </div>
        <Form.Item
          name="radiusInMeters"
          label="RADIUS (METERS)"
          initialValue={100}
        >
          <InputNumber className="w-full h-12 rounded-xl pt-2" />
        </Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          className="w-full h-16 bg-cyan-600 rounded-2xl font-black italic uppercase"
        >
          Authorize Site <Save size={18} className="ml-2" />
        </Button>
      </Form>
    </Card>
  );
};

export default AddLocation;
