import { ICON_TILE, type TileColor } from "@/components/Icons";
import { CARD, H2, LEAD, SECTION } from "./styles";

export type UseCase = {
  icon: (p: { className?: string }) => React.ReactNode;
  tile: TileColor;
  title: string;
  body: string;
};

export type UseCaseGridProps = {
  title: string;
  sub?: string;
  items: UseCase[];
};

export default function UseCaseGrid({ title, sub, items }: UseCaseGridProps) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>{title}</h2>
      {sub && <p className={`${LEAD} mt-4`}>{sub}</p>}
      <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, tile, title: t, body }) => (
          <li key={t} className={CARD}>
            <span className={`flex h-10 w-10 items-center justify-center rounded-[11px] ${ICON_TILE[tile]}`}>
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-[1.05rem]">{t}</h3>
            <p className="mt-1.5 text-[0.86rem] leading-[1.6] text-text-muted">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
