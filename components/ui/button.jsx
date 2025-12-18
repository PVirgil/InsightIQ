export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`bg-indigo-700 text-white font-semibold px-6 py-2 rounded-xl hover:bg-indigo-800 transition ${className}`}
    >
      {children}
    </button>
  );
}
