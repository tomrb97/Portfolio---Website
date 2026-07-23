import { useParams, Link } from 'react-router';
import { projects } from '../data/projectsData';
import { Tag } from '../components/Tag';
import { PrimaryButton } from '../components/PrimaryButton';
import { GoLongProject } from './GoLongProject';
import { LookinProject } from './LookinProject';
import { KobeBeefProject } from './KobeBeefProject';
import { BraindProject } from './BraindProject';
import { AllygieProject } from './AllygieProject';
import { InfinityPetsProject } from './InfinityPetsProject';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const projectTitles: Record<string, string> = {
  'go-long': 'GO.LONG',
  'lookin': 'LOOKIN',
  'kobe-beef': 'KOBE-BEEF',
  'braind': 'BRAIND',
  'allygie': 'Allygie',
  'infinity-pets': 'Infinity Pets',
};

export function Project() {
  const { slug } = useParams();
  useDocumentTitle(slug ? (projectTitles[slug] ?? slug) : '');

  // Route to custom project pages. Case-study heroes and their dramatic
  // dark sections keep fixed brand colors; neutral sections follow the theme.
  const customPages: Record<string, React.ReactNode> = {
    'go-long': <GoLongProject />,
    'lookin': <LookinProject />,
    'kobe-beef': <KobeBeefProject />,
    'braind': <BraindProject />,
    'allygie': <AllygieProject />,
    'infinity-pets': <InfinityPetsProject />,
  };

  if (slug && customPages[slug]) {
    return <>{customPages[slug]}</>;
  }

  // Generic fallback for projects without custom pages yet
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl text-foreground mb-4">Project not found</h1>
          <Link to="/work" className="text-primary hover:underline">
            Back to Work
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div>
      <section className="bg-background pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-12 lg:col-start-2">
              <Link to="/work" className="text-muted-foreground hover:text-foreground transition-colors mb-12 inline-flex items-center gap-2 text-sm tracking-wide">
                <span>←</span> Back to Work
              </Link>
              <h1 className="text-5xl lg:text-7xl text-foreground mb-8 tracking-tight leading-[1.1]">{project.name}</h1>
              <p className="text-lg text-muted-foreground mb-8 uppercase tracking-wider">{project.category}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag} variant="primary">{tag}</Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 border-t border-border">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-16">
              <div className="aspect-[16/9] bg-muted rounded-lg flex items-center justify-center">
                <span className="text-muted-foreground">Project visuals coming soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-background">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-2 mb-16 lg:mb-0">
              <h2 className="text-4xl text-foreground mb-8 tracking-tight">Overview</h2>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-card border-t border-border">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Next Project</div>
                  <h3 className="text-4xl lg:text-5xl text-foreground mb-4 tracking-tight">{nextProject.name}</h3>
                  <p className="text-muted-foreground text-sm uppercase tracking-wider">{nextProject.category}</p>
                </div>
                <PrimaryButton to={`/project/${nextProject.slug}`}>View Project</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
