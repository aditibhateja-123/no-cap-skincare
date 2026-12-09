import React, { useState } from 'react';
import { History, BookOpen, Camera, Calendar, Heart, Layers, Sun, Tag, Target, MoreHorizontal, X } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'finder' | 'concern' | 'label' | 'scanner' | 'checkins' | 'saved' | 'shelf' | 'history' | 'guide' | 'done';
  setActiveTab: (tab: 'home' | 'finder' | 'concern' | 'label' | 'scanner' | 'checkins' | 'saved' | 'shelf' | 'history' | 'guide' | 'done') => void;
  savedScansCount: number;
  plansCount: number;
  savedWishlistCount: number;
  shelfItemsCount: number;
  onNewScan: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedScansCount,
  plansCount,
  savedWishlistCount,
  shelfItemsCount,
  onNewScan,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const go = (tab: NavbarProps['activeTab']) => {
    setMoreOpen(false);
    setActiveTab(tab);
  };
  const moreTabs: { tab: NavbarProps['activeTab']; label: string; Icon: typeof Sun; count?: number }[] = [
    { tab: 'label', label: 'Label guide', Icon: Tag },
    { tab: 'checkins', label: 'Check-ins', Icon: Calendar, count: plansCount },
    { tab: 'saved', label: 'Saved products', Icon: Heart, count: savedWishlistCount },
    { tab: 'history', label: 'History', Icon: History, count: savedScansCount },
    { tab: 'guide', label: 'Tone & skin guide', Icon: BookOpen },
  ];
  const mainTabs: { tab: NavbarProps['activeTab']; label: string; Icon: typeof Sun; count?: number }[] = [
    { tab: 'scanner', label: 'Scan', Icon: Camera },
    { tab: 'finder', label: 'Sunscreen', Icon: Sun },
    { tab: 'concern', label: 'Concern', Icon: Target },
    { tab: 'shelf', label: 'Shelf', Icon: Layers, count: shelfItemsCount },
  ];
  const moreActive = moreTabs.some((m) => m.tab === activeTab);
  return (
    <>
    <header className="sticky top-0 z-40 px-3 sm:px-4 pt-3">
      <div className="max-w-7xl mx-auto clay clay-pill bg-white/85 backdrop-blur-md px-4 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between gap-3 h-16">
          {/* Logo & Brand */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-stone-900">
                  No Cap
                </span>
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full bg-[#ffd2c2] text-stone-900">
                  Honest Picks
                </span>
              </div>
              <p className="text-xs text-stone-600 hidden sm:block">
                Honest skincare picks
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <nav className="hidden md:flex items-center gap-0.5 min-w-0 overflow-x-auto [&>button]:shrink-0 [&>button]:whitespace-nowrap">
            <button
              onClick={() => setActiveTab('finder')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 cursor-pointer ${
                activeTab === 'finder'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Sun className="w-4 h-4 hidden min-[1400px]:block" />
              <span>Sunscreen finder</span>
            </button>

            <button
              onClick={() => setActiveTab('scanner')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 cursor-pointer ${
                activeTab === 'scanner'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Camera className="w-4 h-4 hidden min-[1400px]:block" />
              <span>Skin Scanner</span>
            </button>

            <button
              onClick={() => setActiveTab('concern')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 cursor-pointer ${
                activeTab === 'concern'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Target className="w-4 h-4 hidden min-[1400px]:block" />
              <span>Know your concern</span>
            </button>

            <button
              onClick={() => setActiveTab('label')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 cursor-pointer ${
                activeTab === 'label'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Tag className="w-4 h-4 hidden min-[1400px]:block" />
              <span>Label guide</span>
            </button>

            <button
              onClick={() => setActiveTab('shelf')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 relative cursor-pointer ${
                activeTab === 'shelf'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Layers className="w-4 h-4 hidden min-[1400px]:block" />
              <span>My shelf</span>
              {shelfItemsCount > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    activeTab === 'shelf'
                      ? 'bg-white text-stone-900'
                      : 'bg-[#ffd2c2] text-stone-900'
                  }`}
                >
                  {shelfItemsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('checkins')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 relative cursor-pointer ${
                activeTab === 'checkins'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Calendar className="w-4 h-4 hidden min-[1400px]:block" />
              <span>Check-ins</span>
              {plansCount > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    activeTab === 'checkins'
                      ? 'bg-white text-stone-900'
                      : 'bg-[#ffd2c2] text-stone-900'
                  }`}
                >
                  {plansCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 relative cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <Heart className="w-4 h-4 hidden min-[1400px]:block" />
              <span className="hidden sm:inline">Saved Products</span>
              <span className="sm:hidden">Saved</span>
              {savedWishlistCount > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    activeTab === 'saved'
                      ? 'bg-white text-stone-900'
                      : 'bg-[#ffd2c2] text-stone-900'
                  }`}
                >
                  {savedWishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 relative cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <History className="w-4 h-4 hidden min-[1400px]:block" />
              <span>History</span>
              {savedScansCount > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    activeTab === 'history'
                      ? 'bg-white text-stone-900'
                      : 'bg-[#ffd2c2] text-stone-900'
                  }`}
                >
                  {savedScansCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('guide')}
              className={`flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 cursor-pointer ${
                activeTab === 'guide'
                  ? 'bg-[#c9bdff] text-stone-900 shadow-[inset_-2px_-3px_6px_rgba(90,70,200,0.22),inset_2px_2px_5px_rgba(255,255,255,0.7),3px_4px_8px_rgba(90,70,200,0.2)]'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-[#e3f4ee]'
              }`}
            >
              <BookOpen className="w-4 h-4 hidden min-[1400px]:block" />
              <span className="hidden 2xl:inline">Tone & Skin Guide</span>
              <span className="2xl:hidden">Guide</span>
            </button>
          </nav>
        </div>
      </div>
    </header>

    {/* Phone bottom bar */}
    {moreOpen && (
      <div className="md:hidden fixed inset-0 z-50 bg-stone-900/40" onClick={() => setMoreOpen(false)}>
        <div
          className="absolute left-0 right-0 bottom-0 bg-white rounded-t-[36px] p-4 pb-24 shadow-[0_-10px_30px_rgba(70,90,140,0.18)] space-y-1"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-2 pb-2">
            <span className="font-bold text-stone-900">More</span>
            <button onClick={() => setMoreOpen(false)} aria-label="Close" className="p-2 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
          {moreTabs.map(({ tab, label, Icon, count }) => (
            <button
              key={tab}
              onClick={() => go(tab)}
              className={`w-full flex items-center gap-3 px-3 py-3.5 rounded-2xl text-left text-base font-bold cursor-pointer ${
                activeTab === tab ? 'bg-[#c9bdff] text-stone-900' : 'text-stone-800 hover:bg-[#e3f4ee]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="flex-1">{label}</span>
              {!!count && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#ffd2c2] text-stone-900">{count}</span>}
            </button>
          ))}
        </div>
      </div>
    )}
    <nav
      className="md:hidden fixed bottom-2 left-2 right-2 z-[60] bg-white/95 backdrop-blur clay rounded-[28px] grid grid-cols-5"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {mainTabs.map(({ tab, label, Icon, count }) => (
        <button
          key={tab}
          onClick={() => go(tab)}
          className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold cursor-pointer rounded-3xl ${
            activeTab === tab && !moreOpen ? 'text-stone-900 bg-[#e0d9ff]' : 'text-stone-600'
          }`}
        >
          <Icon className="w-5 h-5" />
          {label}
          {!!count && <span className="absolute top-1 right-[22%] min-w-4 h-4 px-1 rounded-full bg-[#ffd2c2] text-stone-900 text-[10px] font-bold flex items-center justify-center">{count}</span>}
          
        </button>
      ))}
      <button
        onClick={() => setMoreOpen((v) => !v)}
        className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold cursor-pointer rounded-3xl ${
          moreActive || moreOpen ? 'text-stone-900 bg-[#e0d9ff]' : 'text-stone-600'
        }`}
      >
        <MoreHorizontal className="w-5 h-5" />
        More
      </button>
    </nav>
    </>
  );
};
