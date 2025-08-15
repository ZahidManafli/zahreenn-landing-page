import { useState } from "react";
import subjectsIMG from '../assets/images/subjects-user.png'
import scheduleImg from '../assets/images/schedule.png'
import createQuizImg from '../assets/images/create-quiz.png'
import reguestImg from '../assets/images/sorgu3.png'
const RecentUpdateArea = () => {
  const [activeTab, setActiveTab] = useState("sagird");
  const tabItems = [
    { id: "sagird", title: "Şagird", icon: "fa-solid fa-user" },
    { id: "valideyn", title: "Valideyn", icon: "fa-solid fa-hands-holding-child" },
    { id: "muellim", title: "Müəllim", icon: "fa-solid fa-person-chalkboard" },
    { id: "direktor", title: "Direktor/Repititor", icon: "fa-solid fa-user-tie" },
  ];

  const tabContent = {
    sagird: {
      title: "Şagird",
      subtitle: "Portal vasitəsilə gündəlik dərs cədvəli və sınaqlar",
      description:
        "Şagird portal vasitəsilə gündəlik dərs cədvəlini rahatlıqla izləyə bilər və dərs saatlarına vaxtında hazır ola bilər. Müəllimlərin yaratdığı sınaqları işləyərək bilik səviyyəsini yoxlaya bilər və nəticələrini dərhal görə bilər. Hər sınaqdan sonra əldə etdiyi nəticə və statistikalar vasitəsilə öz gücünü digər şagirdlərlə müqayisə edə bilər. Portal şagirdlərə öyrənmə prosesini izləmək, zəif və güclü tərəflərini müəyyən etmək imkanı verir. Eyni zamanda, gələcək dərs saatlarına və sınaqlara hazırlanmaq üçün xəbərdarlıqlar ala bilər. Şagirdlər üçün platforma həm dərs materiallarını izləmək, həm də qiymətləndirmə nəticələrini görmək üçün vahid mərkəzdir. Randevular və tapşırıqlar bölməsi öyrənmə prosesini daha planlı və sistemli edir. Öyrənmə statistikasını vizual qrafiklər ilə görmək mümkündür. Platforma həmçinin interaktiv testlər və viktorinalar təqdim edir, şagirdlərin bilik səviyyəsini artırır. Beləliklə, şagirdlər həm gündəlik dərslərini idarə edə bilir, həm də öz inkişafını izləyə bilirlər.",
      image: subjectsIMG,
    },
    valideyn: {
      title: "Valideyn",
      subtitle: "Övladlarının təhsilinə nəzarət",
      description:
        "Valideyn portal vasitəsilə övladının təhsil fəaliyyətlərini izləyə bilər. Övladının dərs cədvəlini, dərs saatlarını və iştirakını nəzarətdə saxlaya bilər. Valideyn, övladının sınaq nəticələrini, orta qiymətləri və inkişaf göstəricilərini görərək tədris prosesinə dəstək ola bilər. Platforma valideynlər üçün övladın təhsilində zəif və güclü tərəfləri müəyyən etmək üçün statistikalar təqdim edir. Həmçinin, övladın randevu və tapşırıqlarını izləmək imkanı verir. Valideyn övladının sınaq nəticələrinə görə fərdi planlar qurmağa və onu dəstəkləməyə imkan tapır. Platforma vasitəsilə dərs saatlarına gecikmələrin qarşısını almaq üçün xəbərdarlıqlar göndərilir. Valideyn həmçinin müəllimlər ilə əlaqə saxlayaraq övladının təhsil prosesinə daha aktiv qoşula bilər. Portal valideyn-övlad münasibətlərini gücləndirir və təhsildə şəffaflıq yaradır. Beləliklə, valideyn övladının inkişafını hər zaman izləyə və dəstəkləyə bilir.",
      image: scheduleImg,
    },
    muellim: {
      title: "Müəllim",
      subtitle: "Qrupların və dərslərin idarə olunması",
      description:
        "Müəllim portal vasitəsilə qruplar yarada və şagirdləri asanlıqla əlavə edə bilər. Hər qrup üçün dərs günləri və saatlarını təyin edə bilər, dərs saatlarını izləyə və idarə edə bilər. Müəllim uşaqlara müxtəlif sınaqlar yarada və nəticələri dərhal izləyə bilər. Platforma müəllimə şagirdlərin inkişafını, zəif və güclü tərəflərini analiz etmək imkanı verir. Müəllim dərs planlarını mərkəzləşdirilmiş şəkildə idarə edə bilər və qruplar üzrə statistikaları görə bilər. Eyni zamanda, portal müəllimə randevuları, tapşırıqları və dərs materiallarını bir mərkəzdə saxlamağa imkan verir. Müəllim hər şagirdin fərdi nəticələrini izləyə və tələbələrə fərdi tövsiyələr verə bilər. Sınaqların nəticələri qrafik və statistik formada göstərilir. Müəllim portal vasitəsilə valideynlərlə də əlaqə saxlaya bilər. Bu platforma müəllimin işini asanlaşdırır, tədris prosesini effektiv və sistemli edir.",
      image: createQuizImg,
    },
    direktor: {
      title: "Direktor/Repititor",
      subtitle: "Kurs və müəllim idarəsi",
      description:
        "Direktor və ya repititor kursda bütün iştirakçıların idarəsini həyata keçirə bilər. Şagird, valideyn və müəllim əlavə edə bilər, kursun tədris edəcəyi fənnləri və müəllimləri təyin edə bilər. Direktor qrupların fəaliyyətini izləyə və tədris prosesini optimallaşdıra bilər. Hər müəllimin göstəriş faizini və fəaliyyət statistikasını görə bilər. Repititor birdən çox fənni idarə edə bilər və hər fənn üçün sınaq nəticələrini ayrı-ayrılıqda izləyə bilər. Platforma vasitəsilə dərs saatlarının planlanması, qrup idarəsi və randevuların izlənməsi asanlaşır. Kursa aid hər bir məlumat vahid sistemdə toplandığı üçün idarəetmə sürətli və şəffaf olur. Direktor övladların təhsil prosesini, müəllimlərin performansını və qrupların fəaliyyətini daima nəzarətdə saxlayır. Portal kursun ümumi inkişafını və nəticələrini vizual qrafiklərlə göstərir. Beləliklə, direktor və repititor tədris prosesini effektiv və sistemli idarə edə bilir.",
      image: reguestImg,
    },
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 w-[90%] mx-auto">
        <div className="flex flex-col items-center">
          {/* Tabs */}
          {/* design ul that in desktop 4 in tablet 2 in mobile 2 but with less space between items */}
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {tabItems.map((tab) => (
              <li className="flex items-center justify-center" key={tab.id}>
                <button
                  className={`cursor-pointer flex flex-col items-center px-4 py-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-500 text-cyan-500"
                      : "border-transparent text-gray-500 hover:text-cyan-500"
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className={`text-2xl ${tab.icon} mb-1`}></span>
                  <span className="font-medium">{tab.title}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Tab Content */}
          {tabItems.map((tab) => (
            <div
              key={tab.id}
              className={`${activeTab === tab.id ? "block" : "hidden"} w-full`}
            >
              <div className="flex flex-col lg:flex-row items-center gap-10">
                {/* Text */}
                <div className="lg:w-1/2">
                  <p className="text-sm text-cyan-500 font-semibold">
                    {tabContent[tab.id].title}
                  </p>
                  <h3 className="text-2xl lg:text-3xl font-bold mt-2 mb-4">
                    {tabContent[tab.id].subtitle}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {tabContent[tab.id].description}
                  </p>
                </div>

                {/* Image */}
                <div className="lg:w-1/2">
                  <img
                    src={tabContent[tab.id].image}
                    alt={tabContent[tab.id].title}
                    className="rounded-lg  w-full"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentUpdateArea;
