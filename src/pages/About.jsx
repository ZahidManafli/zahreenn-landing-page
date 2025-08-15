import React from "react";
export default function About() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50">
      <section className="w-full bg-cyan-600 text-white py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">Haqqımızda</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Zahreenn – müəllimlər, valideynlər və şagirdlər üçün kurs idarəetmə sistemidir. 
          Platformamız kurs yaratmaq, qrupları izləmək və nəticələri asanlıqla idarə etmək imkanı verir.
        </p>
      </section>

      <section className="max-w-3xl mx-auto mt-10 p-6 text-center bg-white shadow rounded">
        <h2 className="text-2xl font-bold mb-4">Missiyamız</h2>
        <p className="text-gray-600">
          Bizim məqsədimiz müəllim, valideyn və şagirdlər arasında güclü əlaqə yaradaraq təhsil prosesini daha səmərəli etməkdir. Zahreenn platforması vasitəsilə kurslarınızı asanlıqla idarə edə, qrupları təşkil edə və dərs cədvəllərini planlaşdıra bilərsiniz. Şagirdlərin nəticələri real vaxtda izlənir, valideynlər övladlarının inkişafını daim görə bilir, müəllimlər isə tədris prosesini tam nəzarətdə saxlayır. Missiyamız hər bir iştirakçı üçün şəffaf, rahat və interaktiv bir tədris ekosistemi yaratmaqdır. Biz təhsili yalnız izlənən deyil, eyni zamanda inkişaf etdirən bir təcrübəyə çevirmək üçün buradayıq.
        </p>
      </section>
    </div>
  );
}
