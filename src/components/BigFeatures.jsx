import groupImg from '../assets/images/group.png'
import scheduleImg from '../assets/images/schedule.png'
import FeatureRow from './FeatureRow';

const BigFeatures = () => {
  const features = [
    {
      id: 1,
      image: groupImg,
      title: "Qruplarınızı idarə edin",
      subtitle: "Müəllimlər və Repititorlar üçün qrup idarəsi",
      description:
        "Qruplar yaradın, şagirdləri əlavə edin və qruplara gün və saat təyin edin. Dərs saatlarını izləyin və şagirdlərin iştirakını nəzarətdə saxlayın. Hər qrup üçün fərdi tapşırıqlar və sınaqlar təyin edə bilərsiniz. Sınaqların nəticələrini dərhal izləyərək şagirdlərin inkişafını qiymətləndirin. Qruplar üzrə ümumi statistika və performans göstəricilərini görə bilərsiniz. Platforma müəllimlərə və repititorlara qrupları asanlıqla idarə etməyə imkan verir. Qrupların və dərs saatlarının mərkəzləşdirilmiş idarəsi sayəsində tədris prosesi daha effektiv olur. Hər şagirdin fərdi nəticələri və statistikaları asanlıqla əldə edilə bilər. Platforma həmçinin valideynlər üçün də məlumatları təqdim edir. Beləliklə, dərslər və qruplar tam nəzarət altında olur.",
      reverse: false,
    },
    {
      id: 2,
      image: scheduleImg,
      title: "Dərs Cədvəlini izləyin",
      subtitle: "Şagirdlər və valideynlər üçün cədvəl izləmə",
      description:
        "Şagirdlər öz gündəlik dərs cədvəllərini izləyə bilər və dərs saatlarına vaxtında hazır ola bilər. Valideynlər övladlarının dərs saatlarını və iştirakını nəzarətdə saxlayır. Cədvəl üzərində randevular və tapşırıqlar qeyd edilə bilər. Platforma dərs cədvəllərini vizual və interaktiv formada göstərir. Gələcək dərs və tədbirlərə hazırlanmaq üçün xəbərdarlıqlar alınır. Müəllimlər dərs cədvəlini qruplara görə asanlıqla idarə edə bilər. Qruplara əlavə edilən dəyişikliklər dərhal bütün istifadəçilərə əks olunur. Dərs cədvəli və tapşırıqlar mərkəzləşdirilmiş şəkildə təqib edilir. Təhsil prosesində şəffaflıq və planlılıq təmin edilir. Beləliklə, bütün iştirakçılar dərsləri və qrupları effektiv idarə edə bilir.",
      reverse: true,
    },
  ];

  return (
    <section className="py-16 bg-white mt-5">
      <div className="container px-4 w-[90%] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Qruplar və Dərs Cədvəlini İdarə Edin
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto">
            Portal vasitəsilə qrupları yaradın, dərs cədvəlini izləyin və şagirdlərin
            fəaliyyətini effektiv şəkildə idarə edin. Müəllimlər, valideynlər və
            repititorlar üçün tədris prosesini asanlaşdıran bütün funksiyalar bir
            mərkəzdə təqdim olunur.
          </p>
        </div>

        {features.map((feature) => (
          <FeatureRow key={feature.id} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default BigFeatures;
