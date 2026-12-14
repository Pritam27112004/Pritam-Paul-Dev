
function Footer() {
  return (
    <footer className="w-full pt-8 pb-10 border-t border-[#303030] flex flex-col items-center gap-5">

      {/* Animated Footer Banner */}
      <img
        src="/footer-banner.gif"
        alt="Animated sunset landscape with a sleeping cat"
        width="717"
        height="237"
        className="w-[717px] h-[237px] max-w-full object-contain"
      />

      {/* Copyright */}
      <p className="m-0 text-[#999999] text-[14px] text-center">
        © {new Date().getFullYear()} Pritam Paul
      </p>

    </footer>
  );
}

export default Footer;
