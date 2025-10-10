import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
    return (
        <div className="bg-black min-h-screen text-white">
            <section className="max-w-3xl mx-auto px-4 py-14">
                <h1 className="text-3xl font-bold mb-3">Contact Me</h1>
                <p className="text-slate-300 mb-10">
                    I’d love to hear from you. Whether it’s a project idea, a job opportunity, or just a
                    hello—drop me a line below or connect via my socials.
                </p>

                {/* Contact form */}
                <form
                    className="space-y-5"
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert("Form submitted (connect this to your backend or service)");
                    }}
                >
                    <div>
                        <label className="block text-sm mb-1">Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-3 py-2 rounded-sm bg-slate-900/60 border border-white/10 text-sm text-white focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full px-3 py-2 rounded-sm bg-slate-900/60 border border-white/10 text-sm text-white focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Message</label>
                        <textarea
                            required
                            rows={5}
                            className="w-full px-3 py-2 rounded-sm bg-slate-900/60 border border-white/10 text-sm text-white focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B]"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="px-5 py-2 rounded-sm bg-[#F59E0B] text-black font-medium shadow-[0_0_8px_#F59E0B] hover:bg-[#f6b23a] transition"
                    >
                        Send Message
                    </button>
                </form>

                {/* Social links */}
                <div className="mt-12">
                    <h2 className="text-lg font-semibold mb-3">Or reach me directly:</h2>
                    <div className="flex gap-5 text-slate-400">
                        <a
                            href="https://linkedin.com/in/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition"
                        >
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a
                            href="https://github.com/yourusername"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition"
                        >
                            <Github className="w-6 h-6" />
                        </a>
                        <a
                            href="mailto:your@email.com"
                            className="hover:text-white transition"
                        >
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
