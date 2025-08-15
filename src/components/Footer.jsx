import React from "react";
import { FaHome, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#F8FCFE] text-gray-800 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Haqqımızda</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Zahreenn — Kurs idarəetmə sistemi. Repititor, və Kurs sahibləri
            üçün öz kursunun idarə olunması, Müəllimlərin öz quruplarını idarə etməsi, Şagirdlər üçün testlərə əlçatanlıq və valideynlərin övladlarına nəzarəti üçün tərtib edilmişdir.
          </p>
          <p className="text-gray-500 text-sm">
            Copyright © {new Date().getFullYear()} Bütün müəllif hüquqları qorunur |
            Zahid Manafli tərəfindən hazırlanmışdır
          </p>
        </div>

        {/* Contact Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Əlaqə Məlumatları</h2>
          <p className="text-gray-600 mb-6">
            Hər zaman müraciətlərinizi, suallarınızı cavablandırmağa hazırıq.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <FaHome className="text-cyan-600 text-xl mt-1" />
              <div>
                <p className="font-semibold">Bakı şəhəri</p>
                <p className="text-gray-600">Təbriz evləri</p>
              </div>
            </li>

            <li className="flex items-start space-x-3">
              <FaPhoneAlt className="text-cyan-600 text-xl mt-1" />
              <div>
                <p className="font-semibold">+994 70 804 75 46</p>
                <p className="text-gray-600">
                  Bazar ertəsi - Cümə, səhər 9-dan axşam 6-ya qədər
                </p>
              </div>
            </li>

            <li className="flex items-start space-x-3">
              <FaEnvelope className="text-cyan-600 text-xl mt-1" />
              <div>
                <p className="font-semibold">zahreenncms@gmail.com</p>
                <p className="text-gray-600">
                  İstənilən vaxt sorğunuzu bizə göndərin!
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
