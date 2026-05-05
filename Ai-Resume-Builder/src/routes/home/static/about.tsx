import Navbar from "../components/layout/Navbar/navbar";
import Footer from "../components/layout/footer/footer";

const bullets = [
  "Build polished resumes in minutes with guided sections",
  "Multiple templates and PDF export ready for ATS-friendly use",
  "Save and reuse your profile to avoid retyping common info",
  "Secure authentication and cloud sync for your data",
];

export const AboutPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <Navbar />
      <div className="pt-[80px] pb-12 px-4 md:px-10 lg:px-16 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            About CV Pro
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            CV Pro is your companion for crafting modern, professional resumes without
            the busywork. We combine clean design, simple workflows, and export-ready
            templates so you can focus on telling your story.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {bullets.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">
                  ✓
                </span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
