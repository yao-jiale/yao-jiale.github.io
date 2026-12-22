import Navbar from '../../../components/Navbar';
import PageTransition from '../../../components/PageTransition';
import BackButton from '../../../components/BackButton';
import { projectsData } from '../../../data/projects';
import { siteConfig } from '../../../siteConfig';

export const metadata = {
  title: "项目详情 | " + siteConfig.title,
  description: "项目展示柜的详细档案",
};

export default function ProjectDetailPage() {
  const project = projectsData[0];

  return (
    <div className="min-h-screen relative pb-20">
      <Navbar />
      <PageTransition>
        <div className="mt-28 w-full max-w-4xl mx-auto px-4 sm:px-10">
          <BackButton />
          <div className="mt-6 rounded-3xl bg-white/60 dark:bg-slate-800/50 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-xl p-6 md:p-10 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>

            {/* 仅右上角 GitHub 图标链接到博主主页 */}
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              title={siteConfig.social.github}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors z-20"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>

            <div className="flex items-center gap-4 mb-6 relative z-10">
              <span className="text-5xl">{project.icon}</span>
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-widest">
                {project.name}
              </h1>
            </div>

            <p className="text-base text-slate-700 dark:text-slate-300 font-serif leading-loose relative z-10">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 relative z-10 mt-8">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-md shadow-sm border border-indigo-500/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PageTransition>
    </div>
  );
}
