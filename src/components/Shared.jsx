import {
  Component,
  useId,
  useInsertionEffect,
  useImperativeHandle,
  useRef,
  useLayoutEffect,
  useState,
  memo,
} from "react";
export function RuntimeStyles() {
  // Library-style example: insert static CSS before layout effects run.
  useInsertionEffect(() => {
    const style = document.createElement("style");
    style.textContent =
      ".runtime-focus:focus-visible{outline:3px solid var(--accent);outline-offset:3px}";
    document.head.appendChild(style);
    return () => style.remove();
  }, []);
  return null;
}
export class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    return this.state.error ? (
      <section className="panel" role="alert">
        <h2>Something went wrong</h2>
        <p>{this.state.error.message}</p>
        <button onClick={() => this.setState({ error: null })}>
          Try again
        </button>
      </section>
    ) : (
      this.props.children
    );
  }
}
export function Badge({ value }) {
  return (
    <span className={"badge " + value.toLowerCase().replaceAll(" ", "-")}>
      {value}
    </span>
  );
}
export function Field({ label, children, ...props }) {
  const id = useId();
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      {children ? (
        <select id={id} {...props}>
          {children}
        </select>
      ) : (
        <input id={id} {...props} />
      )}
    </label>
  );
}
export function SearchBox({ ref, value, onChange }) {
  const input = useRef(null);
  const id = useId();
  useImperativeHandle(
    ref,
    () => ({
      focus: () => input.current?.focus(),
      select: () => input.current?.select(),
    }),
    [],
  );
  return (
    <label className="field" htmlFor={id}>
      <span>Search equipment</span>
      <input
        ref={input}
        id={id}
        className="runtime-focus"
        placeholder="Machine name, ID or line…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
export function MeasuredTable({ children }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const node = ref.current;
    const measure = () =>
      setWidth(Math.round(node.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="table-shell">
      <div className="table-scroll">{children}</div>
      <p className="muted table-note">
        {width > 0 && width < 620
          ? "Scroll horizontally for more columns."
          : "Equipment details · " + (width || "—") + " px available"}
      </p>
    </div>
  );
}
export const Kpi = memo(function Kpi({ label, value, detail }) {
  return (
    <article className="kpi panel">
      <span className="muted">{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
});
export function PageHeading({ title, description, children }) {
  return (
    <header className="page-heading">
      <div>
        <p className="eyebrow">OPERATIONS / PLANT 01</p>
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </div>
      {children}
    </header>
  );
}
