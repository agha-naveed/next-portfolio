export default function Contact() {
    return (
        <section id="contact" className="px-6 md:px-10 pt-28 pb-16 border-t border-white/10">
            <p className="font-mono text-sm text-[#5b8cff] mb-6">05 — Contact</p>
            <h2 className="text-5xl md:text-[9rem] font-semibold tracking-tighter leading-[0.92]">Let’s build<br />something.</h2>
            <a href="mailto:syednaveedabs@gmail.com" className="group mt-12 inline-flex items-center gap-4 text-2xl md:text-5xl font-medium border-b border-white/30 pb-2 hover:text-[#5b8cff] hover:border-[#5b8cff] transition-colors">
                syednaveedabs@gmail.com <span className="transition-transform group-hover:translate-x-2 group-hover:-translate-y-2">↗</span>
            </a>
        </section>
    );
}
