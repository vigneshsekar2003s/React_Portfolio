
import "./Counter.css";
import { useEffect, useRef, useState, memo } from "react";

const CounterItem = memo(function CounterItem({
  end,
  suffix,
  title,
  colorClass,
}) {
  const [count, setCount] = useState(0);

  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;

        started.current = true;

        const duration = 1200;
        const startTime = performance.now();

        function animate(currentTime) {
          const progress = Math.min(
            (currentTime - startTime) / duration,
            1
          );

          setCount(Math.floor(progress * end));

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(end);
          }
        }

        requestAnimationFrame(animate);
      },
      {
        threshold: 0.3,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className={`counter-card ${colorClass}`}>
      <h2 className="counter-number">
        {count}
        {suffix}
      </h2>

      <p>{title}</p>
    </div>
  );
});

function Counter() {
  const counters = [
    {
      end: 10,
      suffix: "+",
      title: "Projects",
      colorClass: "counter-cyan",
    },
    {
      end: 8,
      suffix: "+",
      title: "Certificates",
      colorClass: "counter-violet",
    },
    {
      end: 16,
      suffix: "+",
      title: "Technologies",
      colorClass: "counter-green",
    },
    {
      end: 2,
      suffix: "",
      title: "Internships",
      colorClass: "counter-amber",
    },
  ];

  return (
    <section className="counter-section">
      <div className="counter-container">
        {counters.map((item) => (
          <CounterItem
            key={item.title}
            end={item.end}
            suffix={item.suffix}
            title={item.title}
            colorClass={item.colorClass}
          />
        ))}
      </div>
    </section>
  );
}

export default memo(Counter);
