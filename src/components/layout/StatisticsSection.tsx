import type { Column, MonthlyTrainingStats } from "@/types/table.types";
import Table from "../ui/Table";

export default function StatisticsSection() {
  const columns: Column<MonthlyTrainingStats>[] = [
    { key: "month", header: "Month" },
    { key: "trainers", header: "Active Trainers" },
    { key: "newTrainers", header: "New Trainers" },
    { key: "students", header: "Active Students" },
    { key: "completionRate", header: "Completion Rate (%)" },
    { key: "passRate", header: "Certification Pass Rate (%)" },
    { key: "placementRate", header: "Job Placement Rate (%)" },
    { key: "satisfaction", header: "Satisfaction Score (/5)" },
  ];

  const data = [
    {
      month: "Jan",
      trainers: 42,
      newTrainers: 3,
      students: 610,
      completionRate: 87,
      passRate: 91,
      placementRate: 74,
      satisfaction: 4.5,
    },
    {
      month: "Feb",
      trainers: 44,
      newTrainers: 2,
      students: 645,
      completionRate: 85,
      passRate: 89,
      placementRate: 76,
      satisfaction: 4.4,
    },
    {
      month: "Mar",
      trainers: 45,
      newTrainers: 1,
      students: 700,
      completionRate: 88,
      passRate: 92,
      placementRate: 78,
      satisfaction: 4.6,
    },
    {
      month: "Apr",
      trainers: 47,
      newTrainers: 2,
      students: 690,
      completionRate: 84,
      passRate: 90,
      placementRate: 73,
      satisfaction: 4.3,
    },
    {
      month: "May",
      trainers: 49,
      newTrainers: 2,
      students: 735,
      completionRate: 89,
      passRate: 93,
      placementRate: 80,
      satisfaction: 4.7,
    },
    {
      month: "Jun",
      trainers: 50,
      newTrainers: 1,
      students: 760,
      completionRate: 86,
      passRate: 91,
      placementRate: 77,
      satisfaction: 4.5,
    },
    {
      month: "Jul",
      trainers: 52,
      newTrainers: 2,
      students: 800,
      completionRate: 90,
      passRate: 94,
      placementRate: 82,
      satisfaction: 4.8,
    },
    {
      month: "Aug",
      trainers: 53,
      newTrainers: 1,
      students: 785,
      completionRate: 87,
      passRate: 92,
      placementRate: 79,
      satisfaction: 4.6,
    },
    {
      month: "Sep",
      trainers: 55,
      newTrainers: 2,
      students: 820,
      completionRate: 88,
      passRate: 93,
      placementRate: 81,
      satisfaction: 4.7,
    },
    {
      month: "Oct",
      trainers: 56,
      newTrainers: 1,
      students: 850,
      completionRate: 91,
      passRate: 95,
      placementRate: 83,
      satisfaction: 4.8,
    },
    {
      month: "Nov",
      trainers: 58,
      newTrainers: 2,
      students: 870,
      completionRate: 89,
      passRate: 92,
      placementRate: 80,
      satisfaction: 4.6,
    },
    {
      month: "Dec",
      trainers: 60,
      newTrainers: 2,
      students: 900,
      completionRate: 92,
      passRate: 96,
      placementRate: 85,
      satisfaction: 4.9,
    },
  ];
  return (
    <section id="stat" className="relative stat grid place-content-center">
      <h2 className="text-5xl mx-auto mb-12 leading-[normal] font-bold">Statistics</h2>
      <div className="overflow-x-auto max-w-375">
      <Table
        columns={columns}
        data={data}
      />
      </div>
    </section>
  );
}
