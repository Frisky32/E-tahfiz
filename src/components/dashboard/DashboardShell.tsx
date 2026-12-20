import React from 'react';
import { LucideIcon, Settings } from 'lucide-react';

export interface SidebarItem<T extends string> {
  id: T;
  label: string;
  icon?: LucideIcon;
}

interface DashboardShellProps<T extends string> {
  title: string;
  items: SidebarItem<T>[];
  activeItem: T;
  settingsId: T;
  onSelect: (id: T) => void;
  children: React.ReactNode;
}

export function DashboardShell<T extends string>({
  title,
  items,
  activeItem,
  settingsId,
  onSelect,
  children,
}: DashboardShellProps<T>) {
  const isSettingsActive = activeItem === settingsId;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-sidebar border-r border-border-subtle px-5 py-8"
        aria-label={title}
      >
        <div>
          <h2 className="px-3 text-xl font-bold tracking-tight text-ink">
            {title}
          </h2>
          <nav className="mt-6 space-y-1">
            {items.map((item) => {
              const active = activeItem === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[15px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-canvas text-brand-700 font-semibold border border-border-subtle'
                      : 'text-ink-secondary hover:bg-canvas/60 hover:text-ink border border-transparent font-medium'
                  }`}
                >
                  {Icon && (
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-brand-600' : 'text-ink-muted'}`}
                      strokeWidth={1.85}
                    />
                  )}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-8 mt-8 border-t border-border-subtle/80">
          <button
            type="button"
            onClick={() => onSelect(settingsId)}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[15px] cursor-pointer transition-colors ${
              isSettingsActive
                ? 'bg-canvas text-brand-700 font-semibold border border-border-subtle'
                : 'text-ink-secondary hover:bg-canvas/60 hover:text-ink border border-transparent font-medium'
            }`}
          >
            <Settings
              className={`h-4 w-4 shrink-0 ${isSettingsActive ? 'text-brand-600' : 'text-ink-muted'}`}
              strokeWidth={1.85}
            />
            <span>Pengaturan</span>
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Horizontal Navigation Strip */}
      <div className="lg:hidden bg-sidebar border-b border-border-subtle px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <h2 className="text-base font-bold text-ink">{title}</h2>
          <button
            type="button"
            onClick={() => onSelect(settingsId)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
              isSettingsActive
                ? 'bg-canvas text-brand-700 border border-border-subtle'
                : 'text-ink-secondary hover:text-ink border border-transparent'
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span>Pengaturan</span>
          </button>
        </div>
        <nav
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          aria-label={`Menu ${title}`}
          style={{ scrollbarWidth: 'none' }}
        >
          {items.map((item) => {
            const active = activeItem === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-canvas text-brand-700 font-semibold border border-border-subtle'
                    : 'text-ink-secondary hover:bg-canvas/60 hover:text-ink border border-transparent font-medium'
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1 bg-canvas px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
        {children}
      </div>
    </div>
  );
}
