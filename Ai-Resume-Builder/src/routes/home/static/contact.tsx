import Navbar from "../components/layout/Navbar/navbar";
import Footer from "../components/layout/footer/footer";

export const ContactPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <Navbar />
      <div className="pt-[80px] pb-12 px-4 md:px-10 lg:px-16 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            We’d love to hear from you. Drop a note and we’ll respond within 1–2 business days.
          </p>
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50">
              <h3 className="font-semibold text-gray-900">Email</h3>
              <p className="text-gray-600">support@cvpro.example.com</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50">
              <h3 className="font-semibold text-gray-900">Hours</h3>
              <p className="text-gray-600">Mon–Fri, 9am–6pm</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50">
              <h3 className="font-semibold text-gray-900">Community</h3>
              <p className="text-gray-600">Join our forum for tips and template ideas.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
