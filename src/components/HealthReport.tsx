import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Button,
  Space,
  Tag,
  Divider,
  message,
} from "antd";
import { DownloadOutlined, ReloadOutlined } from "@ant-design/icons";
import { Line } from "@ant-design/charts";
import { Pie } from "@ant-design/plots";
import { exportHealthReportToPDF } from "../services/pdf";
import type { HealthReport, ExerciseDay } from "../types/health";
import type { AppDispatch, RootState } from "../store/store";
import { setLoading } from "../store/appSlice";

import "./HealthReport.css";

interface HealthReportProps {
  report: HealthReport;
  onGenerateNew: () => void;
}

export function HealthReportDisplay({
  report,
  onGenerateNew,
}: HealthReportProps) {
  const reportRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.app);

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    dispatch(setLoading(true));
    try {
      await exportHealthReportToPDF(
        reportRef.current,
        `health-report-${report.userInput.name.replace(/\s+/g, "-")}.pdf`
      );
      message.success("PDF exported successfully!");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to export PDF";
      message.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const getBMIColor = (bmi: number) => {
    if (bmi < 18.5) return "#52c41a";
    if (bmi < 25) return "#1890ff";
    if (bmi < 30) return "#faad14";
    return "#ff7875";
  };

  const nutritionChartData = [
    { type: "Protein", value: report.nutritionInsights.protein.percentage },
    { type: "Carbs", value: report.nutritionInsights.carbs.percentage },
    { type: "Fats", value: report.nutritionInsights.fats.percentage },
  ];

  const bodyCompositionData = [
    { type: "Muscle", value: report.bodyComposition.muscleMass },
    { type: "Fat", value: report.bodyComposition.fatMass },
    { type: "Water", value: report.bodyComposition.waterMass },
    { type: "Bone", value: report.bodyComposition.boneMass },
  ];

  const weightProgressData = report.weightProgress.map((w) => ({
    week: `W${w.week}`,
    weight: w.weight,
  }));

  const activityData = [
    { name: "Cardio", value: report.activityComposition.cardio },
    { name: "Strength", value: report.activityComposition.strength },
    { name: "Stretching", value: report.activityComposition.stretching },
    { name: "Rest", value: report.activityComposition.rest },
  ];

  const exerciseColumns = [
    {
      title: "Day",
      dataIndex: "day",
      key: "day",
      width: "15%",
    },
    {
      title: "Activity",
      dataIndex: "activity",
      key: "activity",
    },
    {
      title: "Duration (min)",
      dataIndex: "duration",
      key: "duration",
      width: "15%",
      align: "center" as const,
    },
    {
      title: "Calories",
      dataIndex: "caloriesBurned",
      key: "caloriesBurned",
      width: "15%",
      align: "center" as const,
    },
    {
      title: "Intensity",
      dataIndex: "intensity",
      key: "intensity",
      width: "15%",
      align: "center" as const,
      render: (intensity: string) => {
        const colors: Record<string, string> = {
          Low: "green",
          Moderate: "gold",
          High: "red",
        };
        return <Tag color={colors[intensity]}>{intensity}</Tag>;
      },
    },
  ];

  const exerciseTableData: Array<ExerciseDay & { key: string }> =
    report.exerciseCalendar.map((day, index) => ({
      ...day,
      key: `${index}`,
    }));

  return (
    <>
      {/* Header */}
      <Card className="report-header">
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={16}>
            <h1 className="report-title">Health & Fitness Report</h1>
            <p className="report-subtitle">
              Personalized insights for {report.userInput.name}
            </p>
          </Col>
          <Col xs={24} sm={8} style={{ textAlign: "right" }}>
            <Space>
              <Button
                icon={<DownloadOutlined />}
                color="cyan"
                variant="solid"
                onClick={handleExportPDF}
                loading={loading}
              >
                Export PDF
              </Button>

              <Button
                icon={<ReloadOutlined />}
                onClick={onGenerateNew}
                loading={loading}
              >
                Generate New
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>
      <div className="health-report" ref={reportRef}>
        <Row gutter={16}>
          <Col xs={24} md={12}>
            {/* Summary Section */}
            <Card title="Health Summary" className="report-card">
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Statistic
                    title="Name"
                    value={report.userInput.name}
                    valueStyle={{ fontSize: "20px" }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Age"
                    value={report.userInput.age}
                    valueStyle={{ fontSize: "20px" }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Current BMI"
                    value={report.bmi}
                    precision={1}
                    valueStyle={{
                      color: getBMIColor(report.bmi),
                      fontSize: "20px",
                    }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="BMI Category"
                    value={report.bmiCategory}
                    valueStyle={{
                      color: getBMIColor(report.bmi),
                      fontSize: "20px",
                    }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Goal Date"
                    value={report.estimatedGoalDate}
                    valueStyle={{ fontSize: "20px" }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Timeline"
                    value={report.timelineWeeks}
                    suffix="weeks"
                    valueStyle={{ fontSize: "20px" }}
                  />
                </Col>
              </Row>
              <Divider />
              <p className="summary-text">{report.summary}</p>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            {/* Weight Progress */}
            <Card title="Weight Progress Timeline" className="report-card">
              <Line
                data={weightProgressData}
                xField="week"
                yField="weight"
                seriesField="type"
                height={300}
              />
            </Card>
          </Col>
        </Row>

        {/* Exercise Calendar */}
        <Card title="Weekly Exercise Calendar" className="report-card">
          <Table
            columns={exerciseColumns}
            dataSource={exerciseTableData}
            pagination={false}
            scroll={{ x: "max-content" }}
          />
        </Card>

        {/* Nutrition Insights */}
        <Card title="Nutrition Insights" className="report-card">
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <h3>Nutrition Breakdown</h3>
              <Pie
                data={nutritionChartData}
                angleField="value"
                colorField="type"
                height={300}
                label={{ text: "value" }}
                tooltip={false}
              />
            </Col>
            <Col xs={24} md={12}>
              <h3>Daily Nutrition Plan</h3>
              <div style={{ marginTop: "20px" }}>
                <Statistic
                  title="Daily Calories"
                  value={report.nutritionInsights.dailyCalories}
                  suffix="kcal"
                />
                <Divider />
                <Row gutter={[16, 16]} style={{ marginTop: "16px" }}>
                  <Col xs={24}>
                    <div className="nutrition-item">
                      <span>Protein</span>
                      <span>
                        {report.nutritionInsights.protein.grams}g (
                        {report.nutritionInsights.protein.percentage}%)
                      </span>
                    </div>
                  </Col>
                  <Col xs={24}>
                    <div className="nutrition-item">
                      <span>Carbohydrates</span>
                      <span>
                        {report.nutritionInsights.carbs.grams}g (
                        {report.nutritionInsights.carbs.percentage}%)
                      </span>
                    </div>
                  </Col>
                  <Col xs={24}>
                    <div className="nutrition-item">
                      <span>Fats</span>
                      <span>
                        {report.nutritionInsights.fats.grams}g (
                        {report.nutritionInsights.fats.percentage}%)
                      </span>
                    </div>
                  </Col>
                </Row>
                <Divider />
                <p style={{ marginTop: "12px", color: "#666" }}>
                  <strong>Meal Plan:</strong>{" "}
                  {report.nutritionInsights.mealPlan}
                </p>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Body Composition */}
        <Card title="Body Composition Analysis" className="report-card">
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <h3>Body Mass Distribution</h3>
              <Pie
                data={bodyCompositionData}
                angleField="value"
                colorField="type"
                height={300}
                label={{ text: "value" }}
                tooltip={false}
              />
            </Col>
            <Col xs={24} md={12}>
              <h3>Activity Composition</h3>
              <Pie
                data={activityData}
                angleField="value"
                colorField="name"
                height={300}
                innerRadius={0.6}
                label={{ text: "value" }}
                tooltip={false}
              />
            </Col>
          </Row>
        </Card>

        {/* Timeline */}
        <Card title="Timeline" className="report-card">
          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <div className="progress-section">
                <h3>Estimated Timeline</h3>
                <p style={{ marginTop: "16px", color: "#666" }}>
                  Estimated goal achievement date:{" "}
                  <strong>{report.estimatedGoalDate}</strong>
                </p>
                <p style={{ color: "#666" }}>
                  Timeline: <strong>{report.timelineWeeks} weeks</strong> (
                  {Math.ceil(report.timelineWeeks / 4)} months)
                </p>
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </>
  );
}
