import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaCodeBranch, FaExternalLinkAlt, FaGithub, FaStar } from 'react-icons/fa';
import { useTheme } from '../context/useTheme';
import SpotlightCard from './common/SpotlightCard';

const THEME_GH_COLORS = {
  indigo: '818cf8',
  emerald: '10b981',
  gold: 'f59e0b',
  crimson: 'f43f5e',
  vaporwave: 'd946ef',
};

const GITHUB_USERNAME = 'ehsanshahid522';

const FALLBACK_DATA = {
  name: 'Ehsan Shahid',
  login: 'ehsanshahid522',
  avatar_url: 'https://avatars.githubusercontent.com/u/186383785?v=4',
  bio: 'Software Engineer | Full Stack Developer | AI Enthusiast',
  html_url: 'https://github.com/ehsanshahid522',
  public_repos: 10,
  followers: 0,
  following: 1,
  topRepos: [
    { id: 1, name: 'order-profit', html_url: 'https://github.com/ehsanshahid522/order-profit', language: 'JavaScript', stargazers_count: 5, forks_count: 2 },
    { id: 2, name: 'snapstrom', html_url: 'https://github.com/ehsanshahid522/snapstrom', language: 'JavaScript', stargazers_count: 3, forks_count: 1 },
    { id: 3, name: 'portfolio', html_url: 'https://github.com/ehsanshahid522/portfolio', language: 'JavaScript', stargazers_count: 8, forks_count: 3 },
    { id: 4, name: 'aml-project', html_url: 'https://github.com/ehsanshahid522/aml-project', language: 'Python', stargazers_count: 4, forks_count: 1 },
  ],
};

const GitHubOverview = () => {
  const { theme } = useTheme();
  const ghChartColor = THEME_GH_COLORS[theme] || '818cf8';
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        if (!profileRes.ok) throw new Error('API Limit or Error');
        const profileJson = await profileRes.json();

        const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
        let reposJson = reposRes.ok ? await reposRes.json() : [];

        setData({
          ...profileJson,
          name: profileJson.name || profileJson.login,
          bio: profileJson.bio || 'Software Engineer | Full Stack Developer',
          topRepos: reposJson.filter(r => !r.fork).slice(0, 4)
        });
      } catch (e) {
        console.error('GitHub API Error:', e);
        setData(FALLBACK_DATA);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="card p-8 flex items-center justify-center text-slate-400 text-xs font-mono">
        Syncing GitHub telemetry...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Profile Summary */}
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SpotlightCard className="p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 rounded-2xl">
          <img
            src={data.avatar_url}
            className="w-14 h-14 rounded-2xl object-cover border border-white/10"
            alt="GitHub Avatar"
          />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="font-bold text-white">{data.name}</h3>
              <a
                href={data.html_url || `https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-primary hover:underline"
              >
                @{data.login}
              </a>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{data.bio}</p>
          </div>

          <div className="flex gap-6 sm:gap-8 text-center">
            <div>
              <div className="font-mono text-xl font-bold text-white">{data.public_repos}</div>
              <div className="text-[11px] text-slate-400">Repos</div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-white">{data.followers}</div>
              <div className="text-[11px] text-slate-400">Followers</div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-white">{data.following}</div>
              <div className="text-[11px] text-slate-400">Following</div>
            </div>
          </div>
        </SpotlightCard>
      </Motion.div>

      {/* Top Repos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.topRepos.map((repo, i) => (
          <Motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="block group"
          >
            <SpotlightCard className="p-4 sm:p-5 h-full rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <FaGithub className="text-slate-400 group-hover:text-primary transition-colors" />
                <FaExternalLinkAlt className="text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h4 className="font-semibold text-sm text-white mb-1 truncate group-hover:text-primary transition-colors">
                {repo.name}
              </h4>
              <p className="text-[11px] font-mono text-primary mb-3">{repo.language || 'Code'}</p>
              <div className="flex gap-4 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1"><FaStar size={11} /> {repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><FaCodeBranch size={11} /> {repo.forks_count}</span>
              </div>
            </SpotlightCard>
          </Motion.a>
        ))}
      </div>

      {/* Dark-Themed Contribution Activity */}
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        <SpotlightCard className="p-5 sm:p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Contribution Graph
            </p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1.5"
            >
              <span>View on GitHub</span>
              <FaExternalLinkAlt size={9} />
            </a>
          </div>

          <div className="hidden sm:block overflow-x-auto bg-[#070b14] p-4 rounded-xl border border-white/[0.07]">
            <img
              src={`https://ghchart.rshah.org/${ghChartColor}/${GITHUB_USERNAME}`}
              alt="GitHub Contributions"
              className="w-full min-w-[700px] h-auto block opacity-90"
              style={{ filter: 'invert(0.92) hue-rotate(180deg) contrast(1.05)' }}
            />
          </div>

          <div
            className="sm:hidden overflow-x-auto bg-[#070b14] p-4 rounded-xl border border-white/[0.07]"
            style={{ direction: 'rtl' }}
          >
            <img
              src={`https://ghchart.rshah.org/${ghChartColor}/${GITHUB_USERNAME}`}
              alt="GitHub Contributions"
              className="h-auto min-w-[700px] block opacity-90"
              style={{ direction: 'ltr', filter: 'invert(0.92) hue-rotate(180deg) contrast(1.05)' }}
            />
          </div>
        </SpotlightCard>
      </Motion.div>
    </div>
  );
};

export default GitHubOverview;
