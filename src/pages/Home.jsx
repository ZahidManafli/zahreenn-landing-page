import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import teacherStudentImg from '../assets/images/teacher-student.jpg';
import teacherImg from '../assets/images/teacher.png';
import studentImg from '../assets/images/student.png';
import parentImg from '../assets/images/parent.png';
import RecentUpdateArea from "../components/RecentUpdateArea";
import BigFeatures from "../components/BigFeatures";
import AdditionalFeatures from "../components/AdditionalFeatures";

export default function Home() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    contactNumber: "",
    role: "repititor", // default value
    course_name: "",
    course_description: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://167.86.97.169/zahren/api/enroll-request/",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status === 201 || res.status === 200) {
        Swal.fire({
          title: "Uğurlu!",
          text: "Sorğunuz göndərildi. Sizinlə əlaqə saxlanılacaq.",
          icon: "success",
          confirmButtonText: "Bağla",
        });
        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          contactNumber: "",
          role: "repititor",
          course_name: "",
          course_description: "",
        });
        setIsModalOpen(false);
      }
    } catch (err) {
      Swal.fire({
        title: "Xəta!",
        text: "Sorğu göndərilmədi. Yenidən yoxlayın.",
        icon: "error",
        confirmButtonText: "Bağla",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center max-w-7xl mx-auto px-6 py-16 space-y-10 md:space-y-0 md:space-x-10 justify-between">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="baskervville-700 text-4xl md:text-5xl text-gray-800 leading-tight ">
            Kurslarınızı Rahatlıqla İdarə Edin
          </h1>
          <p className="baskervville-400 mt-4 text-gray-600 text-lg">
            Müəllimlər, valideynlər və şagirdlər üçün tam kurs idarəetmə sistemi.
            İndi öz kursunuzu yaradın və idarə etməyə başlayın!
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="baskervville-400 mt-6 bg-cyan-600 text-white px-6 py-3 cursor-pointer rounded-md text-lg hover:bg-cyan-700 transition"
          >
            Kurs yarat
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-end">
          <img
            src={teacherStudentImg}
            alt="Teachers and Students"
            className="w-100 rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="baskervville-700 text-3xl text-gray-800 mb-8">
            Niyə Zahreenn?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-md transition">
              <img src={teacherImg} alt="Teacher" className="w-30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Müəllimlər üçün</h3>
              <p className="text-gray-600 baskervville-400">
                Kurslarınızı yaradın, qrupları idarə edin və imtahanlar təyin edin.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-md transition">
              <img src={studentImg} alt="Student" className="w-30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Şagirdlər üçün</h3>
              <p className="text-gray-600 baskervville-400">
                İmtahanlara daxil olun, nəticələrinizi izləyin və öyrənməyə davam edin.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-md transition">
              <img src={parentImg} alt="Parent" className="w-30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Valideynlər üçün</h3>
              <p className="text-gray-600 baskervville-400">
                Övladlarınızın nailiyyətlərini izləyin və məlumatlı qalın.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* now give section that has roles ['Şagird','Valieyn','Müəllim',"Direktor/Repititor"] 
      and a brief description for each role
      */}
      <RecentUpdateArea />
      <BigFeatures />
      <AdditionalFeatures />

      {/* Modal */}
      {isModalOpen && (
        <>
          <div className="fixed inset-0 bg-black opacity-60 z-40"></div>
          <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl">
              <h2 className="text-2xl mb-4 text-center baskervville-700">Yeni Kurs Sorğusu</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-1 w-[100%]">
                  <input
                  type="text"
                  name="first_name"
                  placeholder="Ad"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="last_name"
                  placeholder="Soyad"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>
                <div className="grid grid-cols-2 gap-1 w-[100%]">
                                  <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="contactNumber"
                  placeholder="Əlaqə nömrəsi"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>
                <div className="grid grid-cols-2 gap-1 w-[100%]">
                  <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="repititor">Repititor</option>
                  <option value="admin">Direktor</option>
                </select>
                <input
                  type="text"
                  name="course_name"
                  placeholder="Kurs adı"
                  value={formData.course_name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>
                <textarea
                  name="course_description"
                  placeholder="Kurs təsviri"
                  value={formData.course_description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
                <div className="flex justify-end space-x-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border rounded hover:bg-gray-100"
                  >
                    Bağla
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    {loading ? "Göndərilir..." : "Göndər"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
