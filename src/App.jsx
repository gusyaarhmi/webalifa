import { useState, useEffect } from 'react';
import { Mail, Linkedin, GraduationCap, Briefcase, Users, Wrench, ChevronRight, Menu, X, Award } from 'lucide-react';

const DATA = {
  profile: {
    name: "ALIFA GUSTIA RAHΜΙ",
    title: "Mahasiswa S1 Informatika | UI/UX and Artificial Intelligence Enthusiast",
    email: "gustiarahmialifa@gmail.com",
    phone: "+6281998341269",
    linkedin: "www.linkedin.com/in/alifa-gustia-rahmi-804654270",
    summary: "Mahasiswa S1 Informatika di Universitas Siliwangi yang bersemangat, berdedikasi, dan memiliki kepedulian tinggi terhadap kegiatan sosial dan pendidikan. Berpengalaman dalam organisasi sosial, lomba, dan proyek yang melibatkan kerja sama tim serta komunikasi efektif. Memiliki keterampilan dalam teknologi informasi, Artificial Intelligence, dan desain UI/UX. Berkomitmen untuk berkontribusi positif melalui kegiatan yang berdampak bagi lingkungan sekitar."
  },
  education: [
    {
      institution: "Universitas Siliwangi",
      degree: "S1 Informatika | IPK 3.83/4.00",
      achievements: [
        "Lomba UI/UX Competition Vol 1, Universitas Dirgantara Marsekal Suryadarma (2024-2025)",
        "Lolos seleksi proposal PKM-Pengabdian Masyarakat tingkat Universitas (2024)",
        "2nd Runner Up Lomba Kreasi Cerita Pendek Brain Academy Ruangguru (2021)"
      ]
    }
  ],
  experience: [
    {
      title: "Operator Sekolah",
      company: "SMK Kesehatan Hidayah Medika Tasikmalaya",
      period: "Juli 2024 - Juli 2025",
      descriptions: [
        "Mengelola aplikasi Dapodik dan website sekolah (SIGESIT, Verval PD, dll).",
        "Mengembangkan aplikasi absensi QR Code menggunakan AppSheet.",
        "Proktor Asesmen Nasional & Asesmen Bakat Minat 2024.",
        "Mendesain materi publikasi dan mengelola sosial media sekolah."
      ]
    },
    {
      title: "Pengajar Smart Robotik",
      company: "SMP Negeri 2 Tasikmalaya",
      period: "Januari - Maret 2024",
      descriptions: ["Memberikan materi smart robotik kepada siswa ekstrakurikuler."]
    }
  ],
  organizations: [
    { title: "Volunteer", organization: "HIMA PEDULI 2025", period: "Juli 2025", descriptions: ["Membimbing anak panti asuhan melalui kegiatan games edukatif."] },
    { title: "Panitia OMBUS", organization: "Informatika Universitas Siliwangi", period: "2024", descriptions: ["Kakak pembimbing & membuat format penilaian kelulusan."] },
    { title: "Bendahara Umum", organization: "Karang Taruna Baitul Marhamah III", period: "2022-2023", descriptions: ["Mengelola keuangan & menyusun Rencana Anggaran (RAPB)."] }
  ],
  skills: {
    software: ["Figma", "VS Code", "Adobe Illustrator", "Canva", "Cisco Packet Tracer", "Microsoft Office", "AppSheet"],
    others: ["UI/UX Design", "Manajemen Waktu", "Event Organizing", "Problem Solving"]
  }
};

const SectionHeading = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
      <Icon size={24} />
    </div>
    <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="font-bold text-xl text-indigo-700 cursor-pointer" onClick={() => scrollTo('hero')}>AGR.</div>
          <div className="hidden md:flex gap-8 font-medium text-sm">
            {['Profil', 'Pendidikan', 'Pengalaman', 'Organisasi', 'Keahlian'].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="hover:text-indigo-600 transition-colors uppercase tracking-wider">{item}</button>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 px-6 max-w-6xl mx-auto min-h-[80vh] flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          <div className="inline-block px-4 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-full text-sm">Selamat Datang di Portofolio Saya</div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">Hai, Saya <span className="text-indigo-600">Alifa Gustia</span></h1>
          <p className="text-xl md:text-2xl text-slate-600 font-medium">{DATA.profile.title}</p>
          <p className="text-slate-600 text-lg leading-relaxed">{DATA.profile.summary}</p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <Mail size={18} className="text-indigo-600" />
                <a href={`mailto:${DATA.profile.email}`} className="hover:text-indigo-600 transition-colors">{DATA.profile.email}</a>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <span className="text-indigo-600">📞</span>
                <a href={`tel:${DATA.profile.phone}`} className="hover:text-indigo-600 transition-colors">{DATA.profile.phone}</a>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={`mailto:${DATA.profile.email}`} className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg"><Mail size={18}/> Kontak Saya</a>
              <a href={`https://${DATA.profile.linkedin}`} target="_blank" rel="noreferrer" className="bg-white border border-slate-200 px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-50 transition-all"><Linkedin size={18}/> LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-6 space-y-32 pb-32">
        <section id="pendidikan" className="scroll-mt-24">
          <SectionHeading icon={GraduationCap} title="Pendidikan" />
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-800">{DATA.education[0].institution}</h3>
            <p className="text-indigo-600 font-medium text-lg">{DATA.education[0].degree}</p>
            <div className="mt-6 space-y-3">
              <h4 className="font-bold flex items-center gap-2 text-slate-700"><Award size={18} className="text-indigo-500" /> Pencapaian:</h4>
              <ul className="space-y-3">
                {DATA.education[0].achievements.map((a, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <ChevronRight size={18} className="text-indigo-400 shrink-0 mt-0.5" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="pengalaman" className="scroll-mt-24">
          <SectionHeading icon={Briefcase} title="Pengalaman Kerja" />
          <div className="space-y-12 border-l-2 border-indigo-100 ml-4 pl-8">
            {DATA.experience.map((exp, i) => (
              <div key={i} className="relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="absolute -left-[41px] top-8 w-4 h-4 bg-indigo-500 rounded-full border-4 border-slate-50"></div>
                <h3 className="text-xl font-bold text-slate-800">{exp.title}</h3>
                <p className="text-slate-500 font-medium">{exp.company} | {exp.period}</p>
                <ul className="mt-4 space-y-2 text-slate-600">
                  {exp.descriptions.map((d, j) => <li key={j} className="flex gap-2"><span className="shrink-0 text-indigo-300">•</span> {d}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="organisasi" className="scroll-mt-24">
          <SectionHeading icon={Users} title="Organisasi" />
          <div className="space-y-8">
            {DATA.organizations.map((org, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800">{org.title}</h3>
                <p className="text-slate-500 font-medium">{org.organization} | {org.period}</p>
                <ul className="mt-4 space-y-2 text-slate-600">
                  {org.descriptions.map((d, j) => <li key={j} className="flex gap-2"><span className="shrink-0 text-indigo-300">•</span> {d}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="keahlian" className="scroll-mt-24">
          <SectionHeading icon={Wrench} title="Keahlian" />
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex flex-wrap gap-3">
              {DATA.skills.software.map(s => <span key={s} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors">{s}</span>)}
              {DATA.skills.others.map(s => <span key={s} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">{s}</span>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 text-center">
        <p className="font-bold text-white text-2xl mb-4 tracking-tighter">AGR.</p>
        <p className="text-sm">© {new Date().getFullYear()} Alifa Gustia Rahmi.</p>
      </footer>
    </div>
  );
}