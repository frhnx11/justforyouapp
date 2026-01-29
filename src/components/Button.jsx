export default function Button({ children, onClick, variant = 'primary' }) {
  const variants = {
    primary: `
      relative
      w-full
      px-8 py-4
      bg-slate-900
      text-white font-medium text-base tracking-wide
      rounded-2xl
      transition-all duration-200 ease-out
      hover:bg-slate-800
      hover:shadow-lg hover:shadow-slate-900/20
      active:scale-[0.98]
    `,
    secondary: `
      w-full
      px-8 py-4
      bg-white
      text-slate-700 font-medium text-base tracking-wide
      rounded-2xl
      border border-slate-200
      transition-all duration-200 ease-out
      hover:bg-slate-50 hover:border-slate-300
      active:scale-[0.98]
    `,
  };

  return (
    <button
      onClick={onClick}
      className={variants[variant]}
    >
      {children}
    </button>
  );
}
