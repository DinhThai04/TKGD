import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { FaUser } from "react-icons/fa";
import { MdEdit } from "react-icons/md";

export default function Profile() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <div className="flex">
        <Sidebar />

        {/* CONTENT */}
        <div className="flex-1 p-6">
          {/* BANNER */}
          <div className="w-full h-44 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1588072432836-e10032774350"
              className="w-full h-full object-cover"
            />
          </div>

          {/* PROFILE INFO */}
          <div className="flex items-end gap-4 -mt-10 ml-6">
            {/* AVATAR */}
            <div className="w-24 h-24 bg-green-400 rounded-full border-4 border-white flex items-center justify-center text-white text-3xl">
              <FaUser />
            </div>

            {/* NAME */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Vy Văn Mười
              </h2>

              <p className="text-gray-500 text-sm">Joined Th 04 2025</p>
            </div>
          </div>

          {/* TABS */}
          <div className="flex gap-8 border-b mt-6">
            <div className="pb-3 border-b-2 border-red-500 text-red-500 font-medium cursor-pointer">
              Thông tin cá nhân
            </div>

            <div className="pb-3 text-gray-500 cursor-pointer hover:text-gray-700">
              Đổi mật khẩu
            </div>

            <div className="pb-3 text-gray-500 cursor-pointer hover:text-gray-700">
              Lịch sử làm bài test
            </div>
          </div>

          {/* CARD INFO */}
          <div className="bg-white border rounded-lg mt-6">
            <div className="p-6 font-semibold text-gray-700">Chi tiết</div>

            <div className="divide-y">
              <Item label="Họ tên" value="Vy Văn Mười" />
              <Item label="Email" value="domuoighh@gmail.com" />
              <Item label="Số điện thoại" value="+84868166353" />
              <Item label="Ngày sinh" value="24/2/2004" />
              <Item label="Giới tính" value="Nam" />
              <Item label="Tỉnh / Thành phố" value="Chưa chọn" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Item({ label, value }) {
  return (
    <div className="flex items-center justify-between px-6 py-4">
      <div className="text-gray-500 text-sm">{label}</div>

      <div className="flex items-center gap-4">
        <div className="text-gray-800 text-sm">{value}</div>

        <MdEdit className="text-orange-400 cursor-pointer" />
      </div>
    </div>
  );
}
