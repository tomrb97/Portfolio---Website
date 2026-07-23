import { useLang } from './LangProvider';
import { Link } from 'react-router';
import { Tag } from './Tag';

// Project cover images
import braindCover from '../../assets/projects/braind/products/cover.jpg';
import goLongCover from '../../assets/projects/go-long/campaign/portrait-1.png';
import lookinCover from '../../assets/projects/lookin/products/storefront-sign-cover.jpg';
import kobeBeefCover from '../../assets/projects/kobe-beef/campaign/window-cover.jpg';
import allygieCover from '../../assets/projects/allygie/products/cover.jpg';
import infinityPetsCover from '../../assets/projects/infinity-pets/products/cover.jpg';

const projectCovers: Record<string, string> = {
  'braind': braindCover,
  'go-long': goLongCover,
  'lookin': lookinCover,
  'kobe-beef': kobeBeefCover,
  'allygie': allygieCover,
  'infinity-pets': infinityPetsCover,
};

interface ProjectCardProps {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  imagePlaceholder?: string;
}

export function ProjectCard({ slug, name, category, description, categoryHe, descriptionHe, tags, tagsHe, imagePlaceholder }: ProjectCardProps) {
  const { isHe } = useLang();
  const displayCategory = (isHe && categoryHe) ? categoryHe : category;
  const displayDescription = (isHe && descriptionHe) ? descriptionHe : description;
  const displayTags = (isHe && tagsHe) ? tagsHe : tags;
  const cover = projectCovers[slug];

  return (
    <Link to={`/project/${slug}`} className="group block h-full">
      <article
        className="rounded-lg overflow-hidden transition-all duration-500 hover:shadow-2xl border flex flex-col h-full transform group-hover:-translate-y-2 relative"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--neutral-20)',
          willChange: 'transform',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neutral-30)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--neutral-20)'; }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-1 scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-10"
          style={{ backgroundColor: 'var(--blurple-main)' }}
        />

        <div className="aspect-[4/3] flex items-center justify-center overflow-hidden relative bg-black">
          {cover ? (
            <img
              src={cover}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <>
              <div
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ background: 'linear-gradient(135deg, var(--neutral-20) 0%, var(--neutral-white) 100%)' }}
              />
              {imagePlaceholder && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-sm px-4 py-2 bg-card/50 backdrop-blur-sm rounded-full"
                    style={{ color: 'var(--neutral-40)', fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
                  >
                    {imagePlaceholder}
                  </span>
                </div>
              )}
            </>
          )}

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.04] transition-colors duration-500" />

          <div
            className="absolute top-4 right-4 px-3 py-1.5 rounded-full opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 z-10"
            style={{
              backgroundColor: 'var(--blurple-main)',
              color: 'var(--primary-foreground)',
              fontFamily: 'var(--font-interface)',
              fontWeight: 'var(--font-weight-medium)',
              fontSize: '11px',
              letterSpacing: '0.05em',
            }}
          >
            {isHe ? "צפה ←" : "VIEW →"}
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col flex-grow bg-card relative z-0">
          <div className="flex items-start justify-between mb-3">
            <h3
              className="text-2xl transition-colors duration-300 group-hover:text-[var(--blurple-main)]"
              style={{
                fontFamily: 'var(--font-interface)',
                fontWeight: 'var(--font-weight-medium)',
                letterSpacing: '-0.01em',
                color: 'var(--neutral-black)',
              }}
            >
              {name}
            </h3>
          </div>

          <p
            className={"text-xs tracking-wider mb-4" + (isHe ? "" : " uppercase")}
            style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)', color: 'var(--neutral-40)' }}
          >
            {displayCategory}
          </p>

          <p
            className="mb-6 leading-relaxed line-clamp-2 flex-grow" lang={isHe ? "he" : "en"}
            style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-normal)', color: 'var(--neutral-40)' }}
          >
            {displayDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-6 opacity-100 lg:opacity-70 lg:group-hover:opacity-100 transition-opacity duration-300">
            {displayTags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
          </div>

          <div
            className="flex items-center text-sm font-medium pt-4 mt-auto border-t transition-all duration-300"
            style={{ fontFamily: 'var(--font-interface)', color: 'var(--blurple-main)', borderColor: 'var(--neutral-20)' }}
          >
            <span className="lg:group-hover:mr-2 transition-all">{isHe ? "צפה בפרויקט" : "View Project"}</span>
            <span className="opacity-100 translate-x-0 lg:opacity-0 lg:-translate-x-2 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-300">{isHe ? " ←" : "→"}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
