import leaderboardImg from '../assets/images/leaderboard.png' 
import resultsImg from '../assets/images/result-student.png';
import FeatureRow from './FeatureRow';

const AdditionalFeatures = () => {
  const features = [
    {
      id: 1,
      image: leaderboardImg,
      title: "Liderlər Cədvəli",
      subtitle: "Şagirdlərin ümumi bal üzrə sıralanması",
      description:
        "Şagirdlər öz sınaq və tapşırıq nəticələrini izləyə bilir və platforma üzərində liderlər cədvəlində digər istifadəçilərlə müqayisə edə bilər. Real vaxtda yenilənən cədvəl ümumi bal və fərdi nəticələri göstərir, beləliklə şagirdlər öz performanslarını izləyə və inkişaflarını qiymətləndirə bilər.",
      reverse: false,
    },
    {
      id: 2,
      image: resultsImg,
      title: "Şagirdlərin Nəticələrinin İzlənilməsi",
      subtitle: "Fərdi sınaq və tapşırıq nəticələrinin izlənməsi",
      description:
        "Müəllimlər və valideynlər övladlarının sınaq nəticələrini dərhal izləyə bilər. Platforma hər bir şagird üçün nəticələri təfərrüatlı göstərir, beləliklə zəif tərəfləri müəyyən etmək və tədris strategiyasını tənzimləmək mümkün olur. Nəticələr həm qrafik, həm də cədvəl formasında təqdim olunur.",
      reverse: true,
    },
  ];

  return (
    <section className="py-16 bg-gray-50 mb-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Liderlər Cədvəli və Şagird Nəticələri
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto">
            Şagirdlərin sınaq nəticələrini izləyin və ümumi bal üzrə liderlər cədvəlində müqayisə edin.
            Müəllimlər və valideynlər üçün nəticələr tam şəffaf və mərkəzləşdirilmiş formada təqdim olunur.
          </p>
        </div>

        <div className="space-y-16">
          {features.map((feature) => (
            <FeatureRow key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdditionalFeatures;
