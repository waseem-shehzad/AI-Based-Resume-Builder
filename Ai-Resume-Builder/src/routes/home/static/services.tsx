import Navbar from "../components/layout/Navbar/navbar";
import Footer from "../components/layout/footer/footer";

const services = [
  {
    title: "Template Library",
    desc: "Choose from multiple, distinct templates with instant preview and PDF export.",
  },
  {
    title: "Profile Reuse",
    desc: "Save your profile once and autofill new resumes, including experience and projects.",
  },
  {
    title: "Section Control",
    desc: "Select which entries to include per resume—no more duplicates or clutter.",
  },
  {
    title: "AI Assist",
    desc: "Generate a draft from a job URL, then review and import only what you want.",
  },
];

export const ServicesPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <Navbar />
      <div className="pt-[80px] pb-12 px-4 md:px-10 lg:px-16 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Services
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Everything you need to build, manage, and export resumes with confidence.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="p-5 rounded-xl border border-gray-100 bg-gray-50 hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
