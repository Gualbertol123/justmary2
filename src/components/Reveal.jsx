import { useReveal } from "../hooks/useReveal";

export default function Reveal({ children, delay = 0, className = "", as: Tag = "div", ...props }) {
  const { ref, visible } = useReveal();
  const delayClass = delay ? `reveal-delay-${delay}` : "";
  return (
    <Tag ref={ref} className={`reveal${visible ? " in" : ""} ${delayClass} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
