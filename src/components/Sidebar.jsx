import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 bg-gray-100 min-h-screen p-4">
      <ul className="space-y-2">
        {/* TỔNG QUAN */}
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-4 py-2 rounded ${
                isActive ? "bg-gray-200 font-semibold" : "hover:bg-gray-200"
              }`
            }
          >
            Tổng quan
          </NavLink>
        </li>

        <li className="px-4 py-2 hover:bg-gray-200 rounded cursor-pointer">
          Khóa học
        </li>

        <li className="px-4 py-2 hover:bg-gray-200 rounded cursor-pointer">
          Lịch học
        </li>

        <li className="px-4 py-2 hover:bg-gray-200 rounded cursor-pointer">
          Tài liệu học tập
        </li>

        <li className="px-4 py-2 hover:bg-gray-200 rounded cursor-pointer">
          Chấm điểm IELTS AI
        </li>

        <li className="px-4 py-2 hover:bg-gray-200 rounded cursor-pointer">
          Chấm điểm TOEIC AI
        </li>

        <li className="px-4 py-2 hover:bg-gray-200 rounded cursor-pointer">
          Test online
        </li>
      </ul>
    </div>
  );
}
