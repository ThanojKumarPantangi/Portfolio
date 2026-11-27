import { useEffect, useMemo, useState } from 'react';
import { Star, GitFork, ExternalLink, AlertCircle } from 'lucide-react';
import { GithubIcon as Github } from '../components/BrandIcons';
import SectionHeading from '../components/SectionHeading';
import { personalInfo } from '../data/personalInfo';

const LEVEL_COLORS = [
  'bg-[#ebedf0] dark:bg-[#161b22]',
  'bg-[#9be9a8] dark:bg-[#0e4429]',
  'bg-[#40c463] dark:bg-[#006d32]',
  'bg-[#30a14e] dark:bg-[#26a641]',
  'bg-[#216e39] dark:bg-[#39d353]',
];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildCalendarWeeks(contributions) {
  if (!contributions.length) return { weeks: [], monthLabels: [] };

  const firstDate = new Date(`${contributions[0].date}T00:00:00`);
  const startDayOfWeek = firstDate.getDay(); // 0 (Sun) - 6 (Sat)

  const padded = [
    ...Array.from({ length: startDayOfWeek }, () => null),
    ...contributions,
  ];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const monthLabels = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIdx) => {
    const firstValid = week.find(Boolean);
    if (!firstValid) return;
    const month = new Date(`${firstValid.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      // Avoid overlapping labels on adjacent first columns
      if (monthLabels.length === 0 || weekIdx - monthLabels[monthLabels.length - 1].weekIdx >= 2) {
        monthLabels.push({ weekIdx, label: MONTH_NAMES[month] });
      }
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

export default function GitHubActivity() {
  const currentYear = new Date().getFullYear();
  const yearOptions = useMemo(
    () => [
      { id: 'last', label: 'Last Year' },
      { id: String(currentYear), label: String(currentYear) },
      { id: String(currentYear - 1), label: String(currentYear - 1) },
    ],
    [currentYear]
  );

  const [selectedYear, setSelectedYear] = useState('last');
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [totalContributions, setTotalContributions] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [contribLoading, setContribLoading] = useState(false);
  const [error, setError] = useState(false);

  // Initial load: profile + recent repos
  useEffect(() => {
    let cancelled = false;
    const username = personalInfo.githubUsername;

    async function loadProfileAndRepos() {
      try {
        const [userRes, reposRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        ]);

        if (cancelled) return;

        if (userRes.status === 'fulfilled' && userRes.value.ok) {
          const userData = await userRes.value.json();
          setProfile(userData);
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const repoData = await reposRes.value.json();
          if (Array.isArray(repoData)) {
            setRepos(repoData.slice(0, 6));
          }
        }
      } catch {
        // Handled alongside contribution fetch
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProfileAndRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch contributions whenever selectedYear changes
  useEffect(() => {
    let cancelled = false;
    const username = personalInfo.githubUsername;

    async function loadContributions() {
      setContribLoading(true);
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=${selectedYear}`
        );
        if (cancelled) return;

        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.contributions)) {
            setContributions(data.contributions);
            const totalKey = selectedYear === 'last' ? 'lastYear' : selectedYear;
            setTotalContributions(data.total?.[totalKey] ?? null);
            setError(false);
          }
        } else if (!repos.length) {
          setError(true);
        }
      } catch {
        if (!cancelled && !repos.length) setError(true);
      } finally {
        if (!cancelled) {
          setContribLoading(false);
          setLoading(false);
        }
      }
    }

    loadContributions();
    return () => {
      cancelled = true;
    };
  }, [selectedYear, repos.length]);

  const { weeks, monthLabels } = useMemo(
    () => buildCalendarWeeks(contributions),
    [contributions]
  );

  return (
    <section id="github" className="relative py-14 sm:py-20 bg-[#F4F4F5] dark:bg-[#101218] border-t border-zinc-200 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <SectionHeading
            eyebrow="Open Source & Code"
            title="Building Consistently."
            subtitle="Live repositories and contribution activity fetched directly from GitHub."
          />

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl bg-white dark:bg-[#151923] border border-zinc-200 dark:border-white/10 hover:border-[#3B82F6]/50 px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-[#F5F5F5] transition-colors mb-9"
          >
            <Github className="w-4 h-4" />
            @{personalInfo.githubUsername}
            <ExternalLink className="w-3.5 h-3.5 text-zinc-500 dark:text-[#A1A1AA]" />
          </a>
        </div>

        {loading && (
          <div className="rounded-3xl bg-white dark:bg-[#151923]/60 border border-zinc-200 dark:border-white/10 p-8 text-center text-sm text-zinc-600 dark:text-[#A1A1AA]">
            Loading live GitHub activity...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-3xl bg-white dark:bg-[#151923]/60 border border-zinc-200 dark:border-white/10 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-[#A1A1AA]">
              <AlertCircle className="w-5 h-5 text-[#3B82F6] shrink-0" />
              <span>
                GitHub API rate limit reached or temporarily unavailable. Visit my GitHub profile directly to explore all repositories.
              </span>
            </div>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-zinc-900 text-white dark:bg-[#F5F5F5] dark:text-[#08090D] px-4 py-2 text-xs font-semibold"
            >
              Open GitHub
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-8">
            {/* GitHub-Style Contribution Graph */}
            {contributions.length > 0 && (
              <div className="flex flex-col lg:flex-row gap-5 items-stretch">
                <div className="flex-1 min-w-0 rounded-2xl bg-white dark:bg-[#0D1117] border border-zinc-200 dark:border-[#30363d] p-4 sm:p-6 shadow-sm dark:shadow-none">
                  {/* Top Summary */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <h3 className="text-sm sm:text-base font-medium text-zinc-900 dark:text-[#E6EDF3]">
                      {totalContributions !== null
                        ? `${totalContributions} contributions ${
                            selectedYear === 'last' ? 'in the last year' : `in ${selectedYear}`
                          }`
                        : 'Contribution Activity'}
                    </h3>
                    {profile?.public_repos !== undefined && (
                      <span className="rounded-lg bg-zinc-100 dark:bg-[#161b22] border border-zinc-200 dark:border-[#30363d] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:text-[#8b949e]">
                        {profile.public_repos} public repos
                      </span>
                    )}
                  </div>

                  {/* Calendar Matrix */}
                  <div className={`overflow-x-auto pb-2 transition-opacity ${contribLoading ? 'opacity-50' : 'opacity-100'}`}>
                    <div className="inline-block min-w-[700px]">
                      {/* Month Labels */}
                      <div className="relative h-5 ml-8 mb-1">
                        {monthLabels.map((m) => (
                          <span
                            key={`${m.label}-${m.weekIdx}`}
                            style={{ left: `${m.weekIdx * 14}px` }}
                            className="absolute top-0 text-[11px] text-zinc-500 dark:text-[#8b949e]"
                          >
                            {m.label}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        {/* Weekday Labels */}
                        <div className="grid grid-rows-7 gap-[3px] text-[10px] text-zinc-500 dark:text-[#8b949e] pr-1 select-none w-6">
                          <span />
                          <span className="leading-[11px]">Mon</span>
                          <span />
                          <span className="leading-[11px]">Wed</span>
                          <span />
                          <span className="leading-[11px]">Fri</span>
                          <span />
                        </div>

                        {/* 53-Week Columns */}
                        <div className="flex gap-[3px]">
                          {weeks.map((week, wIdx) => (
                            <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                              {week.map((day, dIdx) =>
                                day ? (
                                  <span
                                    key={day.date}
                                    onMouseEnter={() => setHoveredDay(day)}
                                    onMouseLeave={() => setHoveredDay(null)}
                                    title={`${day.count} contributions on ${day.date}`}
                                    className={`h-[11px] w-[11px] rounded-[2px] ${
                                      LEVEL_COLORS[day.level] || LEVEL_COLORS[0]
                                    } transition-transform hover:scale-125`}
                                  />
                                ) : (
                                  <span key={`empty-${wIdx}-${dIdx}`} className="h-[11px] w-[11px]" />
                                )
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Legend + Hover Readout */}
                  <div className="mt-3 pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-[#8b949e]">
                    <span>
                      {hoveredDay
                        ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                        : 'Hover over any square to inspect daily contributions'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span>Less</span>
                      {LEVEL_COLORS.map((cls, idx) => (
                        <span key={idx} className={`h-[11px] w-[11px] rounded-[2px] ${cls}`} />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>

                {/* Year Selector Sidebar */}
                <div className="flex lg:flex-col gap-2 shrink-0 lg:w-28">
                  {yearOptions.map((yr) => {
                    const active = selectedYear === yr.id;
                    return (
                      <button
                        key={yr.id}
                        type="button"
                        onClick={() => setSelectedYear(yr.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-medium text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-white dark:bg-[#151923] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-[#8b949e] hover:text-zinc-900 dark:hover:text-[#E6EDF3]'
                        }`}
                      >
                        {yr.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recent Public Repositories */}
            {repos.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl bg-white dark:bg-[#151923]/80 border border-zinc-200 dark:border-white/10 hover:border-[#3B82F6]/45 p-5 flex flex-col justify-between shadow-sm dark:shadow-none transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-[#F5F5F5] group-hover:text-[#3B82F6] transition-colors truncate">
                          {repo.name}
                        </h4>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-500 dark:text-[#A1A1AA] shrink-0" />
                      </div>
                      <p className="mt-2 text-xs text-zinc-600 dark:text-[#A1A1AA] line-clamp-2 leading-relaxed">
                        {repo.description || 'Software engineering repository on GitHub.'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-white/8 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-[#A1A1AA]">
                      <span>{repo.language || 'Code'}</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3" /> {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3 h-3" /> {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
