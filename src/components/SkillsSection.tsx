'use client';

import React, { useState, useMemo } from 'react';
import {
  Cloud,
  Server,
  Layout,
  Code2,
  Search,
  X,
  Layers,
  LayoutGrid,
  List,
  ChevronDown,
  ChevronsUpDown,
} from 'lucide-react';
import { portfolioData, SkillCategory, SkillItem } from '../data/portfolioData';
import { EditorialHeading, StarburstMark } from './StudioMotifs';

/**
 * SkillsSection Component - Vibrant Multi-Color Accordion Capabilities Band
 *
 * Categories start collapsed by default to minimize vertical scroll space,
 * using rich per-category color tinting (mustard, terracotta, butter, paper)
 * on the dark charcoal band. Strictly displays verified resume technologies.
 */
export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'detailed' | 'compact'>('detailed');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [activePreviewSkill, setActivePreviewSkill] = useState<{
    skill: SkillItem;
    categoryTitle: string;
    themeKey: string;
  } | null>(null);

  const categoryThemes: Record<
    string,
    {
      icon: React.ComponentType<{ className?: string }>;
      iconBox: string;
      rowTint: string;
      rowOpenTint: string;
      chipTint: string;
      cardAccent: string;
      starColor: string;
      indexColor: string;
      countBadge: string;
    }
  > = {
    'frontend-mobile': {
      icon: Layout,
      iconBox: 'bg-mustard text-ink',
      rowTint: 'border-l-4 border-l-mustard bg-mustard/[0.08] border-mustard/25 hover:bg-mustard/[0.14]',
      rowOpenTint: 'border-l-4 border-l-mustard bg-mustard/[0.13] border-mustard/40',
      chipTint: 'bg-mustard/20 border-mustard/35 text-mustard',
      cardAccent: 'border-mustard/25 hover:border-mustard',
      starColor: 'text-mustard',
      indexColor: 'text-mustard',
      countBadge: 'bg-mustard text-ink border-mustard',
    },
    'backend-databases': {
      icon: Server,
      iconBox: 'bg-terracotta text-paper',
      rowTint: 'border-l-4 border-l-terracotta bg-terracotta/[0.10] border-terracotta/30 hover:bg-terracotta/[0.16]',
      rowOpenTint: 'border-l-4 border-l-terracotta bg-terracotta/[0.16] border-terracotta/45',
      chipTint: 'bg-terracotta/25 border-terracotta/45 text-butter',
      cardAccent: 'border-terracotta/30 hover:border-terracotta',
      starColor: 'text-terracotta',
      indexColor: 'text-terracotta',
      countBadge: 'bg-terracotta text-paper border-terracotta',
    },
    'cloud-infrastructure': {
      icon: Cloud,
      iconBox: 'bg-butter text-ink',
      rowTint: 'border-l-4 border-l-butter bg-butter/[0.08] border-butter/25 hover:bg-butter/[0.14]',
      rowOpenTint: 'border-l-4 border-l-butter bg-butter/[0.13] border-butter/40',
      chipTint: 'bg-butter/20 border-butter/35 text-butter',
      cardAccent: 'border-butter/25 hover:border-butter',
      starColor: 'text-butter',
      indexColor: 'text-butter',
      countBadge: 'bg-butter text-ink border-butter',
    },
    'languages-cms': {
      icon: Code2,
      iconBox: 'bg-paper text-ink',
      rowTint: 'border-l-4 border-l-paper bg-paper/[0.07] border-paper/20 hover:bg-paper/[0.12]',
      rowOpenTint: 'border-l-4 border-l-paper bg-paper/[0.11] border-paper/35',
      chipTint: 'bg-paper/15 border-paper/30 text-paper',
      cardAccent: 'border-paper/25 hover:border-paper',
      starColor: 'text-terracotta',
      indexColor: 'text-paper',
      countBadge: 'bg-paper text-ink border-paper',
    },
  };

  const defaultTheme = {
    icon: Layers,
    iconBox: 'bg-mustard text-ink',
    rowTint: 'border-l-4 border-l-mustard bg-white/[0.04] border-paper/15',
    rowOpenTint: 'border-l-4 border-l-mustard bg-white/[0.08] border-paper/25',
    chipTint: 'bg-white/10 border-paper/20 text-paper',
    cardAccent: 'border-paper/15 hover:border-mustard',
    starColor: 'text-mustard',
    indexColor: 'text-mustard',
    countBadge: 'bg-mustard text-ink border-mustard',
  };

  const allCategories: SkillCategory[] = portfolioData.skills;

  const totalSkillsCount = useMemo(() => {
    return allCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, [allCategories]);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allCategories
      .map((cat) => {
        if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
          return null;
        }
        if (!query) return cat;

        const catMatches =
          cat.title.toLowerCase().includes(query) ||
          cat.description.toLowerCase().includes(query);

        const matchingSkills = cat.skills.filter((skill) => {
          return (
            skill.name.toLowerCase().includes(query) ||
            (skill.highlight && skill.highlight.toLowerCase().includes(query)) ||
            (skill.badge && skill.badge.toLowerCase().includes(query))
          );
        });

        if (catMatches) return cat;
        if (matchingSkills.length > 0) {
          return { ...cat, skills: matchingSkills };
        }
        return null;
      })
      .filter((cat): cat is SkillCategory => cat !== null);
  }, [allCategories, selectedCategory, searchQuery]);

  const currentMatchingCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, [filteredCategories]);

  const isFiltering = searchQuery.trim().length > 0 || selectedCategory !== 'all';

  const allVisibleExpanded =
    filteredCategories.length > 0 &&
    filteredCategories.every((cat) => isFiltering || expandedIds.includes(cat.id));

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllVisible = () => {
    if (allVisibleExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredCategories.map((cat) => cat.id));
    }
  };

  const quickFilterPills = [
    'AWS',
    'React',
    'React Native',
    'Node.js',
    'PostgreSQL',
    'Python',
    'GCP',
    'Terraform',
  ];

  return (
    <section id="skills" className="bg-ink text-paper py-14 sm:py-22 relative overflow-hidden">
      {/* Zero-space ambient studio geometry */}
      <div
        className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-terracotta/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-mustard/10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-7 sm:space-y-10 relative z-10">
        {/* Top Row: Heading + Search & View Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <EditorialHeading
              kicker="CAPABILITIES & VERIFIED STACK"
              lead="What I can build"
              italicWord="for you"
              squiggleColor="mustard"
              surface="dark"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-mustard absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter skills (React, AWS)..."
                aria-label="Search resume skills and technologies"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white/[0.07] border border-paper/20 text-base sm:text-sm text-paper placeholder:text-stone focus:outline-none focus:border-mustard transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone hover:text-paper transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2">
              {!isFiltering && filteredCategories.length > 0 && (
                <button
                  type="button"
                  onClick={toggleAllVisible}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-terracotta hover:bg-terracotta-deep text-[11px] font-mono font-bold text-paper transition-colors cursor-pointer"
                >
                  <ChevronsUpDown className="w-3.5 h-3.5 text-butter" />
                  <span>{allVisibleExpanded ? 'Collapse All' : 'Expand All'}</span>
                </button>
              )}

              <div className="flex items-center p-1 rounded-full bg-white/[0.07] border border-paper/15">
                <button
                  type="button"
                  onClick={() => setViewMode('detailed')}
                  aria-label="Switch to Cards View"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
                    viewMode === 'detailed'
                      ? 'bg-mustard text-ink'
                      : 'text-paper/75 hover:text-paper'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('compact')}
                  aria-label="Switch to Matrix View"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
                    viewMode === 'compact'
                      ? 'bg-mustard text-ink'
                      : 'text-paper/75 hover:text-paper'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Matrix</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category Pills + Quick Filter Chips */}
        <div className="space-y-3 pb-5 border-b border-paper/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`whitespace-nowrap text-[11px] font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-full border transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-mustard border-mustard text-ink'
                    : 'bg-transparent border-paper/20 text-paper/80 hover:border-paper/50 hover:text-paper'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>All ({totalSkillsCount})</span>
              </button>

              {allCategories.map((cat) => {
                const theme = categoryThemes[cat.id] || defaultTheme;
                const Icon = theme.icon;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap text-[11px] font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-full border transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-terracotta border-terracotta text-paper'
                        : 'bg-transparent border-paper/20 text-paper/80 hover:border-paper/50 hover:text-paper'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.title}</span>
                    <span className="opacity-75">({cat.skills.length})</span>
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-mono text-stone shrink-0">
              Showing <strong className="text-mustard">{currentMatchingCount}</strong> / {totalSkillsCount}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
            <span className="text-stone mr-1 uppercase tracking-wider text-[10px]">
              Quick:
            </span>
            {quickFilterPills.map((pill) => {
              const active = searchQuery.toLowerCase() === pill.toLowerCase();
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setSearchQuery(active ? '' : pill)}
                  className={`px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                    active
                      ? 'bg-mustard border-mustard text-ink font-bold'
                      : 'bg-white/[0.04] border-paper/15 text-stone hover:border-paper/45 hover:text-paper'
                  }`}
                >
                  #{pill}
                </button>
              );
            })}
            {(searchQuery || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-[11px] text-mustard hover:underline ml-1 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Colorful Accordion Rows */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl bg-white/[0.03] border border-paper/10 space-y-3">
            <Search className="w-9 h-9 text-stone mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-paper">
              No matching skills found
            </h3>
            <p className="text-xs sm:text-sm text-stone max-w-sm mx-auto">
              Nothing matched &ldquo;{searchQuery}&rdquo;. Clear filters to restore the full toolkit.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mustard text-ink text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredCategories.map((category, idx) => {
              const theme = categoryThemes[category.id] || defaultTheme;
              const Icon = theme.icon;
              const isOpen = isFiltering || expandedIds.includes(category.id);
              const panelId = `skills-panel-${category.id}`;

              return (
                <div
                  key={category.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? theme.rowOpenTint : theme.rowTint
                  }`}
                >
                  {/* Accordion Trigger */}
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer focus:outline-none group"
                  >
                    <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
                      <div
                        className={`p-2.5 sm:p-3 rounded-xl shrink-0 mt-0.5 sm:mt-0 transition-transform group-hover:scale-105 ${theme.iconBox}`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>

                      <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-12 md:items-center gap-2 md:gap-5">
                        <div className="md:col-span-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <span className={`font-mono text-[11px] font-bold shrink-0 ${theme.indexColor}`}>
                            0{idx + 1}
                          </span>
                          <h3 className="font-serif text-lg xs:text-xl sm:text-2xl font-bold text-paper group-hover:text-mustard transition-colors leading-snug break-words">
                            {category.title}
                          </h3>
                          <span className={`sm:hidden font-mono text-[10px] font-bold ${theme.indexColor}`}>
                            ({category.skills.length})
                          </span>
                        </div>

                        {isOpen ? (
                          <p className="md:col-span-7 text-xs text-paper/80 leading-relaxed break-words">
                            {category.description}
                          </p>
                        ) : (
                          <div className="md:col-span-7 flex flex-wrap items-center gap-1.5">
                            {category.skills.slice(0, 4).map((skill) => (
                              <span
                                key={skill.name}
                                className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-semibold ${theme.chipTint}`}
                              >
                                {skill.name}
                              </span>
                            ))}
                            {category.skills.length > 4 && (
                              <span className={`text-[10px] font-mono font-bold ${theme.indexColor}`}>
                                +{category.skills.length - 4} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 pt-0.5 sm:pt-0">
                      <span
                        className={`hidden sm:inline-flex px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider ${theme.countBadge}`}
                      >
                        {category.skills.length} skills
                      </span>
                      <div
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isOpen
                            ? 'bg-mustard border-mustard text-ink rotate-180'
                            : 'bg-ink/60 border-paper/25 text-paper group-hover:border-mustard'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </button>

                  {/* Smooth Expandable Panel */}
                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-5 pt-2 sm:px-5 sm:pb-6 border-t border-paper/10">
                        {viewMode === 'detailed' ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                            {category.skills.map((skill) => (
                              <button
                                key={skill.name}
                                type="button"
                                onClick={() =>
                                  setActivePreviewSkill({
                                    skill,
                                    categoryTitle: category.title,
                                    themeKey: category.id,
                                  })
                                }
                                className={`text-left p-3.5 sm:p-4 rounded-xl bg-ink/85 hover:bg-ink border transition-colors group/skill cursor-pointer flex flex-col justify-between gap-2 min-w-0 ${theme.cardAccent}`}
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <span className="text-xs sm:text-sm font-bold text-paper group-hover/skill:text-mustard flex items-start gap-1.5 transition-colors leading-snug">
                                    <StarburstMark
                                      className={`w-2.5 h-2.5 shrink-0 mt-1 ${theme.starColor}`}
                                    />
                                    <span>{skill.name}</span>
                                  </span>
                                  {skill.badge && (
                                    <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${theme.chipTint}`}>
                                      {skill.badge}
                                    </span>
                                  )}
                                </div>
                                {skill.highlight && (
                                  <p className="text-[11px] text-stone pl-4 leading-relaxed break-words">
                                    {skill.highlight}
                                  </p>
                                )}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {category.skills.map((skill) => (
                              <button
                                key={skill.name}
                                type="button"
                                onClick={() =>
                                  setActivePreviewSkill({
                                    skill,
                                    categoryTitle: category.title,
                                    themeKey: category.id,
                                  })
                                }
                                className={`px-3.5 py-2 rounded-full border bg-ink hover:bg-mustard hover:text-ink hover:border-mustard text-xs font-mono transition-colors flex flex-wrap items-center gap-1.5 cursor-pointer text-left ${theme.cardAccent}`}
                              >
                                <span className="font-bold">{skill.name}</span>
                                {skill.badge && (
                                  <span className="text-[9px] uppercase opacity-75">
                                    {skill.badge}
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Skill Preview Modal */}
      {activePreviewSkill && (
        <div
          className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePreviewSkill(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-paper text-ink border border-ink/15 shadow-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-mustard flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                {activePreviewSkill.categoryTitle}
              </span>
              <button
                type="button"
                onClick={() => setActivePreviewSkill(null)}
                aria-label="Close skill preview"
                className="p-1.5 rounded-full bg-paper/80 hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h4 className="font-serif text-2xl font-bold text-ink">
                  {activePreviewSkill.skill.name}
                </h4>
                {activePreviewSkill.skill.badge && (
                  <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-ink text-paper shrink-0">
                    {activePreviewSkill.skill.badge}
                  </span>
                )}
              </div>

              {activePreviewSkill.skill.highlight && (
                <div className="p-4 rounded-xl bg-paper-bright border border-ink/10 text-xs font-mono text-ink-soft leading-relaxed">
                  {activePreviewSkill.skill.highlight}
                </div>
              )}

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActivePreviewSkill(null)}
                  className="px-5 py-2 rounded-full bg-ink text-paper hover:bg-terracotta text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
