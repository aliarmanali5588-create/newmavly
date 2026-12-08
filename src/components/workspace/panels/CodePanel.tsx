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
          <span className="text-[#576A5A]">{propMatch[2]}</span>
          <span className="text-[#778078]">{propMatch[3]}</span>
          <span className="text-[#181C19]">{propMatch[4]}</span>
        </>
      );
    }
    return <span className="text-[#424A43]">{line}</span>;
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
        <span key={idx} className="font-medium text-[#576A5A]">
          {token}
        </span>
      );
    }
    if (/^(['"]).*\1$/.test(token)) {
      return (
        <span key={idx} className="text-[#3C5240]">
          {token}
        </span>
      );
    }
    if (/^(<\/?[A-Za-z0-9.]+|\/>|>)$/.test(token)) {
      return (
        <span key={idx} className="text-[#181C19] font-medium">
          {token}
        </span>
      );
    }
    return (
      <span key={idx} className="text-[#424A43]">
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
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#181C19]">
            Code
          </h1>
          <p className="mt-1 text-[14px] text-[#778078]">
            Explore your website&apos;s project structure.
          </p>
        </div>

        <span className="rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 py-1 text-[11.5px] font-medium text-[#778078]">
          Illustrative sample files · Read-only preview
        </span>
      </div>

      {/* Code Editor Shell */}
      <div className="grid min-h-[470px] grid-cols-1 overflow-hidden rounded-2xl border border-[rgba(24,28,25,0.12)] bg-[#FFFFFF] lg:grid-cols-[240px_1fr]">
        {/* LEFT: File Explorer */}
        <aside
          aria-label="Project file explorer"
          className="border-b border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] p-3 lg:border-b-0 lg:border-r"
        >
          <p className="px-2 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#778078]">
            Explorer
          </p>

          <div>
            <button
              type="button"
              onClick={() => toggleFolder('src')}
              className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-[12.5px] font-medium text-[#181C19] transition-colors hover:bg-[#DEE5DD]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              {expandedFolders.src ? (
                <ChevronDown className="h-3.5 w-3.5 text-[#778078]" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 text-[#778078]" />
              )}
              {expandedFolders.src ? (
                <FolderOpen className="h-3.5 w-3.5 text-[#576A5A]" />
              ) : (
                <Folder className="h-3.5 w-3.5 text-[#576A5A]" />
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
                        className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-left text-[12.5px] font-medium text-[#424A43] transition-colors hover:bg-[#DEE5DD]/35 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
                      >
                        {isOpen ? (
                          <ChevronDown className="h-3 w-3 text-[#778078]" />
                        ) : (
                          <ChevronRight className="h-3 w-3 text-[#778078]" />
                        )}
                        {isOpen ? (
                          <FolderOpen className="h-3.5 w-3.5 text-[#576A5A]" />
                        ) : (
                          <Folder className="h-3.5 w-3.5 text-[#778078]" />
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
                                className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                                  selected
                                    ? 'bg-[#DEE5DD]/65 font-medium text-[#181C19]'
                                    : 'text-[#424A43] hover:bg-[#FFFFFF] hover:text-[#181C19]'
                                }`}
                              >
                                <FileCode2
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    selected
                                      ? 'text-[#576A5A]'
                                      : 'text-[#778078]'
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
                      className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A] ${
                        selected
                          ? 'bg-[#DEE5DD]/65 font-medium text-[#181C19]'
                          : 'text-[#424A43] hover:bg-[#FFFFFF] hover:text-[#181C19]'
                      }`}
                    >
                      <FileCode2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? 'text-[#576A5A]' : 'text-[#778078]'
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
        <div className="flex min-w-0 flex-col bg-[#FFFFFF]">
          {/* File Tab Header */}
          <div className="flex h-11 items-center justify-between gap-3 border-b border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] px-4">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[12px] font-medium text-[#181C19]">
                <FileCode2
                  className="h-3.5 w-3.5 text-[#576A5A]"
                  strokeWidth={1.85}
                />
                <span className="truncate">{activeFile.path}</span>
              </span>
              <span className="hidden text-[11px] text-[#778078] sm:inline">
                Sample code
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-2.5 text-[11.5px] font-medium text-[#424A43] transition-colors hover:border-[#576A5A]/50 hover:text-[#181C19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#576A5A]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#576A5A]" />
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
          <div className="flex-1 overflow-x-auto bg-[#FFFFFF] py-4 font-mono text-[12.5px] leading-[1.65]">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, index) => (
                  <tr key={index} className="hover:bg-[#FAFAF8]">
                    <td className="w-12 select-none px-4 text-right text-[11px] tabular-nums text-[#778078]/75">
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
