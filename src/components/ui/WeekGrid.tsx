import type { Lang, Plan } from '@/lib/capacity/engine';

const LANG: Record<Lang, string> = { DE: 'German', EN: 'English', ES: 'Spanish', FR: 'French', NL: 'Dutch' };

export function teamName(pool: string): string {
  const [lang, track] = pool.split('-') as [Lang, string];
  return track === 'payroll' ? `${LANG[lang]} payroll` : LANG[lang];
}

const shade = (load: number) => ({
  backgroundColor: `rgba(17,17,16,${(0.06 + Math.min(load, 1) * 0.5).toFixed(2)})`,
});

/** All weeks as small squares. With `linked`, each run of red weeks opens the planner on its first week. */
export function WeekGrid({ plan, linked = false }: { plan: Plan; linked?: boolean }) {
  return (
    <div className={linked ? 'space-y-1' : 'space-y-[3px]'}>
      {plan.pools.map((pool) => {
        const cells = plan.cells[pool];
        const isShort = (week: number) => cells[week]?.status === 'short';
        return (
          <div key={pool} className="flex items-center gap-3">
            <span
              className={`shrink-0 font-medium leading-tight ${linked ? 'w-[4.6rem] text-sm md:w-36 md:text-base' : 'w-28 text-xs'}`}
            >
              {teamName(pool)}
            </span>
            <span className="relative flex flex-1 gap-[3px]">
              {cells.map((cell, week) => {
                const size = linked ? 'h-9 md:h-12' : 'h-3 lg:h-5';
                if (!isShort(week)) return <span key={week} className={`flex-1 ${size}`} style={shade(cell.load)} />;
                if (!linked) return <span key={week} className={`flex-1 bg-poster ${size}`} />;
                if (isShort(week - 1)) return null;
                let run = 1;
                while (isShort(week + run)) run++;
                return (
                  <a
                    key={week}
                    href={`/workflows/capacity/#${pool}-${week}`}
                    aria-label={`${teamName(pool)}: ${run} short weeks. Open them in the planner`}
                    className="flex gap-[3px] transition-opacity duration-200 hover:opacity-75"
                    style={{ flex: `${run} 1 ${(run - 1) * 3}px` }}
                  >
                    {Array.from({ length: run }, (_, i) => (
                      <span key={i} className={`flex-1 bg-poster ${size}`} />
                    ))}
                  </a>
                );
              })}
            </span>
          </div>
        );
      })}
    </div>
  );
}
