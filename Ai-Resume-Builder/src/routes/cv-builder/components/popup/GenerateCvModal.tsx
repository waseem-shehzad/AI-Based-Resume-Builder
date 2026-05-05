import React, { useCallback, useState } from "react";
import { Modal, Form, Input, Button, message } from "antd";
import { saveFullCV } from "../../services/full-cv-service";
import { supabase } from "core/lib/supabaseClient";

interface GenerateCvModalProps {
  visible: boolean;
  onClose: () => void;
}

const GenerateCvModal: React.FC<GenerateCvModalProps> = ({
  visible,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const handleManualSave = useCallback(async (cvData: any) => {
    try {
      localStorage.setItem("cv-data", JSON.stringify(cvData));
      const now = new Date();
      localStorage.setItem("cv-last-saved", now.toISOString());

      message.success("CV saved successfully!");
    } catch (error) {
      console.error("Manual save failed:", error);
      message.error("Failed to save CV");
    } finally {
    }
  }, []);

  const SaveCVToDB = async (data: any) => {
    const { personalInfo, education, workExperience, projects, skills } = data;
    const result = await saveFullCV({
      personalInfo,
      education,
      workExperience,
      projects,
      skills,
    });

    if (result.error) {
      throw result.error;
    } else {
      console.log("All CV sections saved:", result.data);
    }
  };
  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error("User not authenticated");
      }

      const response = await fetch("http://localhost:3001/generate-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          jobUrl: values.jobUrl,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate CV");
      }

      const data = await response.json();
      handleManualSave(data);
      await SaveCVToDB(data);
      message.success("CV generated successfully!");
      console.log("Generated CV Data:", data);
      onClose();
    } catch (err: any) {
      console.error(err);
      message.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Generate CV"
      visible={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          jobUrl: "",
        }}
      >
        <Form.Item
          label="Job URL"
          name="jobUrl"
          rules={[{ required: true, type: "url" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Generate CV
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GenerateCvModal;
