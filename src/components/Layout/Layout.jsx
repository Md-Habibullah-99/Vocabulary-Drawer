/**
 * Layout.jsx
 * -----------
 * Shared page chrome for every route: the top bar (logo/home link,
 * "Add words", "Manage", Settings), plus the two things that can
 * overlay ANY route regardless of which one is active —
 * DuplicateReviewPanel and SettingsPanel. The routed page itself
 * renders through <Outlet />.
 *
 * This component owns no app state itself. Everything it needs
 * (settings, cards, tags, history, the duplicate-review workflow, the
 * mobile sidebar toggle) is handed down from App.jsx, which is where
 * useFlashcards/useDeckNavigation actually live. Keeping Layout this
 * "dumb" is what makes it reusable across every route without caring
 * what that route's page component needs internally.
 *
 * Props:
 *  - isSidebarOpen / onOpenSidebar: mobile sidebar toggle (hamburger
 *    button only rendered while on the home route)
 *  - isSettingsOpen / onOpenSettings / onCloseSettings
 *  - settings, onUpdateSetting, onResetData, cards, categories, tags,
 *    history, onClearHistory, onUpdateCard, onRestoreBackup: forwarded
 *    straight through to SettingsPanel
 *  - showDuplicateReview, pendingImport, onConfirmDuplicateReview,
 *    onCancelDuplicateReview: forwarded to DuplicateReviewPanel
 */

import React from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, Settings as SettingsIcon, Plus, FolderCog } from "lucide-react";

import SettingsPanel from "../SettingsPanel";
import DuplicateReviewPanel from "../DuplicateReviewPanel";

export default function Layout({
  isSidebarOpen,
  onOpenSidebar,
  isSettingsOpen,
  onOpenSettings,
  onCloseSettings,
  settings,
  onUpdateSetting,
  onResetData,
  cards,
  categories,
  tags,
  history,
  onClearHistory,
  onUpdateCard,
  onRestoreBackup,
  showDuplicateReview,
  pendingImport,
  onConfirmDuplicateReview,
  onCancelDuplicateReview,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const isAddWordsRoute = location.pathname === "/add-words";
  const isManageRoute = location.pathname === "/manage";
  const isHomeRoute = location.pathname === "/";

  return (
    <div className="paper-texture min-h-screen md:h-screen md:overflow-hidden flex flex-col font-body">
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 py-3 border-b border-rule bg-paper">
        <div className="flex items-center gap-2">
          {isHomeRoute && !showDuplicateReview && (
            <button
              type="button"
              onClick={onOpenSidebar}
              aria-label="Open sidebar"
              className="md:hidden p-2 -ml-1 rounded-sm border border-rule text-ink/70 hover:border-ink/40 transition-colors"
            >
              <Menu size={16} />
            </button>
          )}
          {/* basename="/vocab_draw" on the router means "/" here always
              resolves to "/vocab_draw" in the actual URL bar. */}
          <Link to="/">
            <span className="font-display font-semibold text-lg text-ink">
              Vocabulary Drawer
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          {!isAddWordsRoute && !showDuplicateReview && (
            <button
              type="button"
              onClick={() => navigate("/add-words")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-rule text-ink/70 text-sm hover:border-ink/40 transition-colors"
            >
              <Plus size={15} />
              Add words
            </button>
          )}
          {!isManageRoute && !showDuplicateReview && (
            <button
              type="button"
              onClick={() => navigate("/manage")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-rule text-ink/70 text-sm hover:border-ink/40 transition-colors"
            >
              <FolderCog size={15} />
              Manage
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="p-2 rounded-sm border border-rule text-ink/70 hover:border-ink/40 transition-colors"
          >
            <SettingsIcon size={16} />
          </button>
        </div>
      </header>

      {/* Routed page content stays MOUNTED (just hidden) while duplicate
          review is showing on top of it, rather than being unmounted —
          otherwise cancelling the review would wipe whatever text/format
          the learner had set up in the ImportPanel form, forcing them to
          redo it. */}
      <div className={`flex flex-1 min-h-0 flex-col ${showDuplicateReview ? "hidden" : ""}`}>
        <Outlet />
      </div>

      {showDuplicateReview && (
        <main className="flex-1">
          <DuplicateReviewPanel
            duplicates={pendingImport.duplicates}
            uniqueCount={pendingImport.unique.length}
            onConfirm={onConfirmDuplicateReview}
            onCancel={onCancelDuplicateReview}
          />
        </main>
      )}

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={onCloseSettings}
        settings={settings}
        onUpdateSetting={onUpdateSetting}
        onResetData={onResetData}
        cards={cards}
        categories={categories}
        tags={tags}
        history={history}
        onClearHistory={onClearHistory}
        onUpdateCard={onUpdateCard}
        onRestoreBackup={onRestoreBackup}
      />
    </div>
  );
}
