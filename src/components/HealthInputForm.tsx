import {
  Form,
  Button,
  Input,
  InputNumber,
  Card,
  Spin,
  message,
  Row,
  Col,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  setUserInput,
  setLoading,
  setError,
  setHealthReport,
} from "../store/appSlice";
import HealthLLMService from "../services/llm";
import type { AppDispatch, RootState } from "../store/store";
import type { UserInput } from "../types/health";

interface HealthInputFormProps {
  onSubmit: () => void;
}

export function HealthInputForm({ onSubmit }: HealthInputFormProps) {
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.app);

  const handleSubmit = async (values: UserInput) => {
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      dispatch(setUserInput(values));

      const report = await HealthLLMService.generateHealthReport(values);
      dispatch(setHealthReport(report));
      message.success("Health report generated successfully!");
      onSubmit();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to generate report";
      dispatch(setError(errorMessage));
      message.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <Spin spinning={loading}>
      <Card
        title="Health Profile"
        className="health-input-form"
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Name"
            name="name"
            rules={[
              { required: true, message: "Please enter your name" },
              { min: 2, message: "Name must be at least 2 characters" },
            ]}
          >
            <Input placeholder="John Doe" />
          </Form.Item>

          <Form.Item
            label="Age (years)"
            name="age"
            rules={[
              { required: true, message: "Please enter your age" },
              {
                type: "number",
                min: 15,
                max: 120,
                message: "Age must be between 15 and 120",
              },
            ]}
          >
            <InputNumber min={15} max={120} style={{ width: "100%" }} />
          </Form.Item>
          <Row gutter={16}>
            <Col span={24} md={12}>
              <Form.Item
                label="Current Weight (kg)"
                name="currentWeight"
                rules={[
                  {
                    required: true,
                    message: "Please enter your current weight",
                  },
                  {
                    type: "number",
                    min: 20,
                    max: 500,
                    message: "Invalid weight",
                  },
                ]}
              >
                <InputNumber
                  min={20}
                  max={500}
                  step={0.1}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>

            <Col span={24} md={12}>
              <Form.Item
                label="Height (cm)"
                name="height"
                rules={[
                  { required: true, message: "Please enter your height" },
                  {
                    type: "number",
                    min: 100,
                    max: 250,
                    message: "Invalid height",
                  },
                ]}
              >
                <InputNumber min={100} max={250} style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24} md={12}>
              <Form.Item
                label="Goal Weight (kg)"
                name="goalWeight"
                rules={[
                  { required: true, message: "Please enter your goal weight" },
                  {
                    type: "number",
                    min: 20,
                    max: 500,
                    message: "Invalid weight",
                  },
                ]}
              >
                <InputNumber
                  min={20}
                  max={500}
                  step={0.1}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>

            <Col span={24} md={12}>
              <Form.Item
                label="Exercise Time per Day (minutes)"
                name="exerciseTimePerDay"
                rules={[
                  { required: true, message: "Please enter exercise time" },
                  {
                    type: "number",
                    min: 0,
                    max: 1440,
                    message: "Invalid duration",
                  },
                ]}
              >
                <InputNumber
                  min={0}
                  max={1440}
                  placeholder="30"
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              style={{ width: "100%" }}
            >
              Generate Health Report
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </Spin>
  );
}
