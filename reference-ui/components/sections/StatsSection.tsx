import Image from "next/image";
import { assets } from "@/lib/assets";
import { stats } from "@/lib/constants";

export function StatsSection() {
  return (
    <section className="stats-section">
      {stats.map((stat) => (
        <div key={stat.label} className="stats-section__item">
          <Image src={assets.paidToUsers} alt="" width={48} height={48} className="stats-section__icon" />
          <p className="headline-l mb-2">{stat.value}</p>
          <p className="text-body-bold">
            <strong>{stat.label.split(" ").slice(0, 2).join(" ")}</strong>{" "}
            {stat.label.split(" ").slice(2).join(" ")}
          </p>
        </div>
      ))}
    </section>
  );
}
