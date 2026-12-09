import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileCode2,
  Folder,
  FolderOpen,
} from 'lucide-react';
import {
  ILLUSTRATIVE_CODE_FILES,
  type IllustrativeCodeFile,
} from '../workspaceData';

function renderHighlightedLine(line: string, language: 'tsx' | 'css') {
  if (!line) return '\u00A0';

  if (language === 'css') {
    const propMatch = line.match(/^(\s*)([a-z-]+|\-\-[a-z-]+)(:)(.*)$/i);
    if (propMatch) {
      return (
        <>
          <span>{propMatch[1]}</span>
          <span className="text-[var(--color-accent)]">{propMatch[2]}</span>
          <span className="text-[var(--color-text-muted)]">{propMatch[3]}</span>
          <span className="text-[var(--color-text-primary)]">{propMatch[4]}</span>
        </>
      );
    }
    return <span className="text-[var(--color-text-secondary)]">{line}</span>;
  }

  // Lightweight deterministic JSX/TS token styling without HTML injection
  const tokens = line.split(
    /(\bimport\b|\bfrom\b|\bexport\b|\bfunction\b|\bconst\b|\breturn\b|\binterface\b|\btype\b|\bas\b|'[^']*'|"[^"]*"|<\/?[A-Za-z0-9.]+|\/>|>)/g
  );

  return tokens.map((token, idx) => {
    if (!token) return null;
    if (
      /^(import|from|export|function|const|return|interface|type|as)$/.test(
        token
      )
    ) {
      return (
        <span key={idx} className="font-medium text-[var(--color-accent)]">
          {token}
        </span>
      );
    }
    if (/^(['"]).*\1$/.test(token)) {
      return (
        <span key={idx} className="text-[var(--color-accent-hover)]">
          {token}
        </span>
      );
    }
    if (/^(<\/?[A-Za-z0-9.]+|\/>|>)$/.test(token)) {
      return (
        <span key={idx} className="font-medium text-[var(--color-text-primary)]">
          {token}
        </span>
      );
    }
    return (
      <span key={idx} className="text-[var(--color-text-secondary)]">
        {token}
      </span>
    );
  });
}

export const CodePanel: React.FC = () => {
  const [selectedPath, setSelectedPath] = useState<string>(
    ILLUSTRATIVE_CODE_FILES[0].path
  );
  const [expandedFolders, setExpandedFolders] = useState<
    Record<string, boolean>
  >({
    src: true,
    'src/components': true,
    'src/pages': true,
    'src/styles': true,
  });
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const activeFile: IllustrativeCodeFile = useMemo(
    () =>
      ILLUSTRATIVE_CODE_FILES.find((f) => f.path === selectedPath) ??
      ILLUSTRATIVE_CODE_FILES[0],
    [selectedPath]
  );

  const folders = ['src/components', 'src/pages', 'src/styles'] as const;
  const rootFiles = ILLUSTRATIVE_CODE_FILES.filter((f) => f.folder === 'src');

  const toggleFolder = (folder: string) => {
    setExpandedFolders((prev) => ({ ...prev, [folder]: !prev[folder] }));
  };

  const handleCopyCode = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activeFile.content);
      }
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 1800);
  };

  const lines = activeFile.content.split('\n');

  return (
    <div className="mx-auto max-w-[960px] space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Code
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Explore your website&apos;s project structure.
          </p>
        </div>

        <span className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-text-muted)]">
          Illustrative sample files · Read-only preview
        </span>
      </div>

      {/* Code Editor Shell */}
      <div className="grid min-h-[380px] sm:min-h-[470px] grid-cols-1 overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] lg:grid-cols-[240px_1fr]">
        {/* LEFT: File Explorer */}
        <aside
          aria-label="Project file explorer"
          className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3 lg:border-b-0 lg:border-r"
        >
          <p className="px-2 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--color-text-muted)]">
            Explorer
          </p>

          <div>
            <button
              type="button"
              onClick={() => toggleFolder('src')}
              className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[12.5px] font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-accent-tint-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              {expandedFolders.src ? (
                <ChevronDown className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
              )}
              {expandedFolders.src ? (
                <FolderOpen className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              ) : (
                <Folder className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              )}
              <span>src</span>
            </button>

            {expandedFolders.src && (
              <div className="mt-1 space-y-1 pl-3">
                {folders.map((folderKey) => {
                  const folderName = folderKey.replace('src/', '');
                  const folderFiles = ILLUSTRATIVE_CODE_FILES.filter(
                    (f) => f.folder === folderKey
                  );
                  const isOpen = expandedFolders[folderKey];

                  return (
                    <div key={folderKey}>
                      <button
                        type="button"
                        onClick={() => toggleFolder(folderKey)}
                        className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-left text-[12.5px] font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                      >
                        {isOpen ? (
                          <ChevronDown className="h-3 w-3 text-[var(--color-text-muted)]" />
                        ) : (
                          <ChevronRight className="h-3 w-3 text-[var(--color-text-muted)]" />
                        )}
                        {isOpen ? (
                          <FolderOpen className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                        ) : (
                          <Folder className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                        )}
                        <span>{folderName}</span>
                      </button>

                      {isOpen && (
                        <div className="mt-0.5 space-y-0.5 pl-4">
                          {folderFiles.map((file) => {
                            const selected = file.path === activeFile.path;
                            return (
                              <button
                                key={file.path}
                                type="button"
                                onClick={() => setSelectedPath(file.path)}
                                className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                                  selected
                                    ? 'bg-[var(--color-accent-tint)] font-medium text-[var(--color-text-primary)]'
                                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'
                                }`}
                              >
                                <FileCode2
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    selected
                                      ? 'text-[var(--color-accent)]'
                                      : 'text-[var(--color-text-muted)]'
                                  }`}
                                  strokeWidth={1.8}
                                />
                                <span className="truncate">{file.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {rootFiles.map((file) => {
                  const selected = file.path === activeFile.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setSelectedPath(file.path)}
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                        selected
                          ? 'bg-[var(--color-accent-tint)] font-medium text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'
                      }`}
                    >
                      <FileCode2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
                        }`}
                        strokeWidth={1.8}
                      />
                      <span className="truncate">{file.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT: Editor Tab + Code View */}
        <div className="flex min-w-0 flex-col bg-[var(--color-surface-elevated)]">
          {/* File Tab Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] px-3 py-2 sm:h-11 sm:px-4 sm:py-0">
            <div className="flex min-w-0 max-w-full items-center gap-2">
              <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 font-mono text-[12px] font-medium text-[var(--color-text-primary)]">
                <FileCode2
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                  strokeWidth={1.85}
                />
                <span className="truncate">{activeFile.path}</span>
              </span>
              <span className="hidden shrink-0 text-[11px] text-[var(--color-text-muted)] sm:inline">
                Sample code
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 text-[11.5px] font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[var(--color-accent)]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Code Lines */}
          <div className="flex-1 overflow-x-auto overscroll-x-contain bg-[var(--color-surface-elevated)] py-4 font-mono text-[12px] sm:text-[12.5px] leading-[1.65]">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index} className="hover:bg-[var(--color-surface-hover)]">
                    <td className="w-12 select-none px-4 text-right text-[11px] tabular-nums text-[var(--color-text-muted)]/75">
                      {index + 1}
                    </td>
                    <td className="whitespace-pre pr-6">
                      {renderHighlightedLine(line, activeFile.language)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
