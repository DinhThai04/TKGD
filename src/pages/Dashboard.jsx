import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* HEADER FULL WIDTH */}
      <Header />

      {/* BODY */}
      <div className="flex">
        {/* SIDEBAR */}
        <Sidebar />

        {/* CONTENT */}
        <div className="flex-1 p-6">
          <h1 className="text-xl font-bold mb-6 text-center">
            Quá trình học tập
          </h1>

          <div className="flex gap-6 justify-center">
            <StatCard title="Thời gian học" value="159 giờ" />

            <StatCard title="Đang học" value="2 khóa học" />

            <StatCard title="Chờ lớp" value="1 khóa" />

            <StatCard title="Hoàn thành" value="3 khóa" />
          </div>
        </div>
      </div>
    </div>
  );
}
