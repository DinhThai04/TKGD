import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPhone, FaEnvelope, FaSearch, FaBell } from "react-icons/fa";
import { MdWarning } from "react-icons/md";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="bg-white border-b">
      <div className="flex items-center justify-between px-6 py-3">
        {/* LEFT */}
        <div className="flex items-center gap-6">
          <div className="text-2xl font-bold text-red-500">imap</div>

          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <FaPhone className="text-red-500" />
            0967127895
          </div>

          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <FaEnvelope className="text-red-500" />
            dvkh@imap.edu.vn
          </div>
        </div>

        {/* SEARCH */}
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-96">
          <input
            className="bg-transparent outline-none flex-1 text-sm"
            placeholder="Bạn đang tìm kiếm điều gì?"
          />
          <FaSearch className="text-red-500" />
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">
          <MdWarning className="text-gray-500 text-xl" />

          <div className="flex items-center gap-2 text-gray-600">
            <FaBell />
            Thông báo
          </div>

          <div className="text-gray-700">Vy Văn Mười</div>

          {/* AVATAR + DROPDOWN */}
          <div className="relative">
            <div
              onClick={() => setOpen(!open)}
              className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white text-sm cursor-pointer"
            >
              VV
            </div>

            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md">
                <div
                  onClick={() => navigate("/profile")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Trang cá nhân
                </div>

                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Đăng xuất
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
