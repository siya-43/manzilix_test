import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-2xl font-bold mb-3">
              Manzilix
            </h3>

            <p className="text-slate-400">
              Helping students make confident career and college decisions.
            </p>

            <p className="mt-4 text-blue-400">
              हर कदम मंज़िल की तरफ
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">
              Platform
            </h4>

            <div className="flex flex-col gap-2 text-slate-400">
              <a href="#">Career Discovery</a>
              <a href="#">College Finder</a>
              <a href="#">Mentorship</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">
              Company
            </h4>

            <div className="flex flex-col gap-2 text-slate-400">
              <a href="#">About</a>
              <a href="#">Contact</a>
              <a href="#">Privacy Policy</a>
            </div>

            <h4 className="font-semibold mt-6 mb-4">
              Follow Us
            </h4>

            <div className="flex gap-4 text-2xl">
              <a
                href="https://instagram.com/manzilix_2026"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-pink-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com/company/manzilix"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://youtube.com/@manzilix"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-red-500 transition"
              >
                <FaFacebook />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
          © 2026 Manzilix. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}