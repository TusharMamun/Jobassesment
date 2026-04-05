
const Container = ({ children, className }) => {
  return (
  <div className={`w-[96%] mx-auto px-8 ${className ?? ''}`}>
  {children}
</div>
  );
};

export default Container;