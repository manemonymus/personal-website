"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Star, Users, BookOpen, GitFork } from "lucide-react";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  Rust: "#ce422b",
  Go: "#00add8",
  "C++": "#f34b7d",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

type GitHubData = {
  username: string;
  name: string;
  bio: string;
  followers: number;
  following: number;
  publicRepos: number;
  avatarUrl: string;
  topRepos: {
    name: string;
    description: string;
    language: string;
    stars: number;
    url: string;
    fork: boolean;
  }[];
  topLangs: { name: string; count: number }[];
};

export default function GitHubSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalLangs = data?.topLangs.reduce((a, b) => a + b.count, 0) ?? 1;

  return (
    <section id="github" ref={ref} className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-bold" style={{ fontFamily: "Archivo, sans-serif" }}>
            GitHub
          </h2>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #27272a, transparent)" }} />
          {data && (
            <a
              href={`https://github.com/${data.username}`}
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="flex items-center gap-1.5 text-xs font-mono transition-opacity hover:opacity-70"
              style={{ color: "#3f3f46" }}
            >
              <Github className="w-3.5 h-3.5" />
              @{data.username}
            </a>
          )}
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-6 animate-pulse h-28" />
            ))}
          </div>
        ) : data && !("error" in data) ? (
          <>
            {/* Stats row */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: BookOpen, label: "Public Repos", value: data.publicRepos, color: "#2563eb" },
                { icon: Users, label: "Followers", value: data.followers, color: "#a78bfa" },
                { icon: GitFork, label: "Following", value: data.following, color: "#22c55e" },
                { icon: Star, label: "Top Repos", value: data.topRepos.reduce((a, r) => a + r.stars, 0), color: "#f59e0b" },
              ].map(({ icon: Icon, label, value, color }, i) => (
                <motion.div
                  key={label}
                  className="glass rounded-2xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  style={{ border: `1px solid ${color}22` }}
                >
                  <Icon className="w-5 h-5 mb-3" style={{ color }} />
                  <div className="text-2xl font-bold mb-1" style={{ fontFamily: "Archivo, sans-serif" }}>
                    {value}
                  </div>
                  <div className="text-xs font-mono" style={{ color: "#71717a" }}>
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Top repos */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-sm font-mono mb-4" style={{ color: "#3f3f46" }}>
                  top repositories
                </h3>
                <div className="space-y-4">
                  {data.topRepos.map((repo, i) => (
                    <motion.a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-hover
                      className="flex items-start justify-between gap-3 p-3 rounded-xl transition-all hover:bg-white/5"
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-medium truncate">{repo.name}</span>
                          {repo.fork && (
                            <GitFork className="w-3 h-3 shrink-0" style={{ color: "#71717a" }} />
                          )}
                        </div>
                        {repo.description && (
                          <p className="text-xs truncate" style={{ color: "#71717a" }}>
                            {repo.description}
                          </p>
                        )}
                        {repo.language && (
                          <div className="flex items-center gap-1 mt-1">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ background: LANG_COLORS[repo.language] ?? "#a1a1aa" }}
                            />
                            <span className="text-xs font-mono" style={{ color: "#71717a" }}>
                              {repo.language}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 shrink-0" style={{ color: "#f59e0b" }}>
                        <Star className="w-3 h-3" />
                        <span className="text-xs font-mono">{repo.stars}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Language breakdown */}
              <div className="glass rounded-2xl p-6">
                <h3 className="text-sm font-mono mb-4" style={{ color: "#3f3f46" }}>
                  language breakdown
                </h3>

                {/* Stacked bar */}
                <div className="flex h-3 rounded-full overflow-hidden mb-6 gap-0.5">
                  {data.topLangs.map(({ name, count }) => (
                    <motion.div
                      key={name}
                      title={name}
                      style={{ background: LANG_COLORS[name] ?? "#a1a1aa" }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${(count / totalLangs) * 100}%` } : {}}
                      transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  {data.topLangs.map(({ name, count }, i) => (
                    <motion.div
                      key={name}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.08 }}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ background: LANG_COLORS[name] ?? "#a1a1aa" }}
                      />
                      <span className="text-sm flex-1">{name}</span>
                      <span className="text-xs font-mono" style={{ color: "#71717a" }}>
                        {Math.round((count / totalLangs) * 100)}%
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="glass rounded-2xl p-8 text-center">
            <p className="font-mono text-sm" style={{ color: "#3f3f46" }}>
              Failed to load GitHub data. Check back later.
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
