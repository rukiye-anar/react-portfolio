import developerIllustration from "./assets/developer_illustration.png";
function About() {
  return (
    <div className="about-container">
      <div className="about">
        <div className="write">
           <h1>Merhaba, ben Rukiye Anar</h1>
        <p>
          Yazılım geliştirici, web tasarım meraklısı ve sürekli öğrenmeye açık
          biriyim. Kod yazmayı ve yaratıcı çözümler üretmeyi seviyorum. Bu
          sayfada kendimden ve becerilerimden biraz bahsetmek istiyorum.
          Üniversite eğitimimi 9 Eylül Üniversitesi Elektronik Haberleşme
          Teknolojisi alanında tamamladım, üniversite eğitimim süresince
          sertifikalı diksiyon eğitimi aldım. Üniversite eğitiminin ardından
          Pegasus ve Hepsiburada da çağrı merkezinde 1 yıllık iş deneyiminin
          ardından SmartPro Bilişim Akademisindeki Web ve Mobil Yazılım
          Uzmanlığı Eğitimini tamamladım. Kurs eğitiminin ardından Back.Zone
          şirketinde Front-End Developer olarak çalıştım. Kendimi geliştirmeye
          devam ediyorum.
        </p>
        </div>
        <div className="picture"> <img src={developerIllustration} alt="Frontend Developer" /></div>
      </div>
    </div>
  );
}
export default About;
