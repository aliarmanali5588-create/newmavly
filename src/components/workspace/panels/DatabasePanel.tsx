import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Columns3,
  Database,
  KeyRound,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Rows3,
  Table2,
  Trash2,
  X,
} from 'lucide-react';
import {
  createDatabaseRecord,
  deleteDatabaseRecord,
  getDatabaseSchema,
  queryDatabaseRows,
  updateDatabaseRecord,
  type DatabaseColumn,
  type DatabaseEnv,
  type DatabaseSchema,
  type DatabaseTable,
} from '../../../services/totalumWorkspaceApi';
import { TotalumApiClientError } from '../../../services/totalumApi';

const PAGE_SIZE = 25;

interface DatabasePanelProps {
  accessToken: string | null;
  projectId: string | null;
}

interface RecordEditorState {
  mode: 'create' | 'edit';
  recordId?: string;
  json: string;
}

function errorMessage(err: unknown, fallback: string): string {
  if (err instanceof TotalumApiClientError) return err.message;
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

function renderCell(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function recordIdFor(
  table: DatabaseTable,
  row: Record<string, unknown>
): string | null {
  if (table.primaryKey.length === 1) {
    const value = row[table.primaryKey[0]];
    if (value === null || value === undefined) return null;
    return typeof value === 'object' ? JSON.stringify(value) : String(value);
  }
  if (table.primaryKey.length > 1) {
    const key: Record<string, unknown> = {};
    for (const column of table.primaryKey) key[column] = row[column];
    return JSON.stringify(key);
  }
  return row.rowid === null || row.rowid === undefined
    ? null
    : String(row.rowid);
}

export const DatabasePanel: React.FC<DatabasePanelProps> = ({
  accessToken,
  projectId,
}) => {
  const [env, setEnv] = useState<DatabaseEnv>('dev');
  const [schema, setSchema] = useState<DatabaseSchema | null>(null);
  const [schemaLoading, setSchemaLoading] = useState(false);
  const [schemaError, setSchemaError] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [rowColumns, setRowColumns] = useState<
    Array<{ name: string; sqlType?: string; kind?: string }>
  >([]);
  const [total, setTotal] = useState<number | null>(null);
  const [rowsLoading, setRowsLoading] = useState(false);
  const [rowsError, setRowsError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const [sort, setSort] = useState<{ column: string; dir: 'asc' | 'desc' } | null>(
    null
  );

  const [editor, setEditor] = useState<RecordEditorState | null>(null);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const tables = schema?.tables ?? [];
  const activeTable = tables.find((t) => t.name === selectedTable) ?? null;
  const isSystemTable = activeTable?.kind === 'system';
  const totalColumns = tables.reduce((sum, t) => sum + t.columns.length, 0);

  useEffect(() => {
    if (!accessToken || !projectId) {
      setSchema(null);
      setSchemaError(null);
      setSelectedTable(null);
      return;
    }

    let cancelled = false;
    setSchemaLoading(true);
    setSchemaError(null);

    void getDatabaseSchema(accessToken, projectId, env)
      .then((next) => {
        if (cancelled) return;
        setSchema(next);
        setSelectedTable((current) =>
          next.tables.some((t) => t.name === current)
            ? current
            : (next.tables[0]?.name ?? null)
        );
      })
      .catch((err) => {
        if (cancelled) return;
        setSchema(null);
        setSelectedTable(null);
        setSchemaError(
          errorMessage(err, 'Unable to load the database schema.')
        );
      })
      .finally(() => {
        if (!cancelled) setSchemaLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [accessToken, projectId, env, refreshKey]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setOffset(0);
  }, [selectedTable, env, debouncedSearch, sort]);

  // A sort column from the previous table may not exist in the new one.
  useEffect(() => {
    setSort(null);
  }, [selectedTable]);

  const loadRows = useCallback(async () => {
    if (!accessToken || !projectId || !activeTable) {
      setRows([]);
      setRowColumns([]);
      setTotal(null);
      return;
    }

    setRowsLoading(true);
    setRowsError(null);
    try {
      const result = await queryDatabaseRows(accessToken, projectId, {
        env,
        table: activeTable.name,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
        ...(sort ? { sort: [sort] } : {}),
        page: { limit: PAGE_SIZE, offset },
        count: true,
      });
      setRows(result.rows ?? []);
      setRowColumns(result.columns ?? []);
      setTotal(typeof result.total === 'number' ? result.total : null);
    } catch (err) {
      setRows([]);
      setRowColumns([]);
      setTotal(null);
      setRowsError(errorMessage(err, 'Unable to load database records.'));
    } finally {
      setRowsLoading(false);
    }
  }, [
    accessToken,
    projectId,
    activeTable,
    env,
    debouncedSearch,
    sort,
    offset,
  ]);

  useEffect(() => {
    void loadRows();
  }, [loadRows, refreshKey]);

  const tableColumns: DatabaseColumn[] = activeTable?.columns ?? [];

  const requiredColumns = useMemo(
    () =>
      tableColumns.filter(
        (col) => col.notNull && (col.default === null || col.default === undefined)
      ),
    [tableColumns]
  );

  const displayColumns =
    rowColumns.length > 0
      ? rowColumns.map((c) => c.name)
      : tableColumns.map((c) => c.name);

  const openCreate = () => {
    if (!activeTable) return;
    setEditor({ mode: 'create', json: '{\n  \n}' });
    setEditorError(null);
  };

  const openEdit = (row: Record<string, unknown>) => {
    if (!activeTable) return;
    const recordId = recordIdFor(activeTable, row);
    if (!recordId) return;
    const data: Record<string, unknown> = {};
    for (const column of activeTable.columns) {
      if (activeTable.primaryKey.includes(column.name)) continue;
      data[column.name] = row[column.name];
    }
    setEditor({
      mode: 'edit',
      recordId,
      json: JSON.stringify(data, null, 2),
    });
    setEditorError(null);
  };

  const parseEditorData = (): Record<string, unknown> | null => {
    try {
      const parsed = JSON.parse(editor?.json ?? '') as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        setEditorError('Enter a JSON object of column values.');
        return null;
      }
      return parsed as Record<string, unknown>;
    } catch {
      setEditorError('The record JSON is not valid.');
      return null;
    }
  };

  const handleSaveEditor = async () => {
    if (!accessToken || !projectId || !activeTable || !editor || saving) return;
    const data = parseEditorData();
    if (!data) return;

    setSaving(true);
    setEditorError(null);
    try {
      if (editor.mode === 'create') {
        await createDatabaseRecord(accessToken, projectId, {
          env,
          table: activeTable.name,
          data,
        });
      } else if (editor.recordId) {
        await updateDatabaseRecord(accessToken, projectId, editor.recordId, {
          env,
          table: activeTable.name,
          data,
        });
      }
      setEditor(null);
      setRefreshKey((key) => key + 1);
    } catch (err) {
      setEditorError(errorMessage(err, 'Unable to save the record.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row: Record<string, unknown>) => {
    if (!accessToken || !projectId || !activeTable) return;
    const recordId = recordIdFor(activeTable, row);
    if (!recordId) return;
    if (
      !window.confirm(
        `Delete this record from ${activeTable.name} (${env})? This cannot be undone.`
      )
    ) {
      return;
    }
    try {
      await deleteDatabaseRecord(accessToken, projectId, recordId, {
        env,
        table: activeTable.name,
      });
      setRefreshKey((key) => key + 1);
    } catch (err) {
      setRowsError(errorMessage(err, 'Unable to delete the record.'));
    }
  };

  const pageStart = rows.length > 0 ? offset + 1 : 0;
  const pageEnd = offset + rows.length;
  const canGoBack = offset > 0;
  const canGoForward =
    total !== null ? offset + PAGE_SIZE < total : rows.length === PAGE_SIZE;

  return (
    <div className="mx-auto max-w-[960px] space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Database
          </h1>
          <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
            Read and write this project&apos;s real Totalum database.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-0.5">
            {(['dev', 'live'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setEnv(value)}
                aria-pressed={env === value}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                  env === value
                    ? 'bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {value === 'dev' ? 'Development' : 'Production'}
              </button>
            ))}
          </div>
          <span className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--color-text-muted)]">
            {projectId ? `Totalum V2 · ${env}` : 'No live project'}
          </span>
        </div>
      </div>

      {!accessToken || !projectId ? (
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-5 py-10 text-center">
          <p className="text-[13.5px] font-medium text-[var(--color-text-primary)]">
            Open a live project to browse its database.
          </p>
          <p className="mx-auto mt-1 max-w-[420px] text-[12.5px] text-[var(--color-text-muted)]">
            Database tables and records are read directly from Totalum for the
            project you own.
          </p>
        </section>
      ) : (
        <>
          {schemaError && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-3.5 py-2.5 text-[12.5px] text-[var(--color-danger)]"
            >
              <span className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {schemaError}
              </span>
              <button
                type="button"
                onClick={() => setRefreshKey((key) => key + 1)}
                className="cursor-pointer font-medium underline"
              >
                Retry
              </button>
            </div>
          )}

          <section
            aria-label="Database overview"
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
              <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                <Table2 className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
                <span className="text-[12px] font-medium">Tables</span>
              </div>
              <p className="mt-2 text-[22px] font-semibold tabular-nums text-[var(--color-text-primary)]">
                {schemaLoading ? '—' : tables.length}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                {env === 'dev' ? 'Development database' : 'Production database'}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
              <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                <Columns3 className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
                <span className="text-[12px] font-medium">Defined fields</span>
              </div>
              <p className="mt-2 text-[22px] font-semibold tabular-nums text-[var(--color-text-primary)]">
                {schemaLoading ? '—' : totalColumns}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                Across all tables
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4">
              <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                <Database className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
                <span className="text-[12px] font-medium">Connection</span>
              </div>
              <p className="mt-2 text-[15px] font-semibold text-[var(--color-text-primary)]">
                {schemaLoading ? 'Checking…' : schema ? 'Connected' : 'Unavailable'}
              </p>
              <p className="mt-1 text-[11.5px] text-[var(--color-text-muted)]">
                {schema?.ddlHash ? `Schema ${schema.ddlHash.slice(0, 8)}` : 'Totalum V2'}
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr]">
            <section
              aria-label="Database tables"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3.5"
            >
              <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
                Tables
              </p>

              {schemaLoading && tables.length === 0 && (
                <div className="flex items-center gap-2 px-2 py-6 text-[12.5px] text-[var(--color-text-muted)]">
                  <Loader2 className="h-4 w-4 animate-spin" /> Loading tables…
                </div>
              )}

              {!schemaLoading && tables.length === 0 && !schemaError && (
                <p className="px-2 py-6 text-[12.5px] leading-[1.6] text-[var(--color-text-muted)]">
                  This project has no database tables yet. The Totalum agent
                  creates them when the app needs a schema.
                </p>
              )}

              <div className="space-y-1">
                {tables.map((table) => {
                  const isSelected = table.name === activeTable?.name;
                  return (
                    <button
                      key={table.name}
                      type="button"
                      onClick={() => setSelectedTable(table.name)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                        isSelected
                          ? 'border-[var(--color-accent)]/25 bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]'
                          : 'border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <Table2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected
                              ? 'text-[var(--color-accent)]'
                              : 'text-[var(--color-text-muted)]'
                          }`}
                          strokeWidth={1.85}
                        />
                        <span className="truncate font-mono text-[12.5px]">
                          {table.name}
                        </span>
                      </span>
                      <span className="shrink-0 text-[11px] tabular-nums text-[var(--color-text-muted)]">
                        {table.rowCountEstimate ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="min-w-0 space-y-5">
              {activeTable && (
                <section className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                  <div className="border-b border-[var(--color-divider)] px-4 py-3.5 sm:px-5 sm:py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-mono text-[14.5px] font-semibold text-[var(--color-text-primary)]">
                        {activeTable.name}
                      </h2>
                      <span className="text-[11.5px] text-[var(--color-text-muted)]">
                        {activeTable.columns.length} columns
                        {activeTable.kind !== 'table' ? ` · ${activeTable.kind}` : ''}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-[var(--color-text-secondary)]">
                      {activeTable.label || activeTable.name}
                    </p>
                  </div>

                  <div className="overflow-x-auto overscroll-x-contain">
                    <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                          <th className="px-3.5 py-2.5 sm:px-5">Column</th>
                          <th className="px-3.5 py-2.5 sm:px-5">Type</th>
                          <th className="px-3.5 py-2.5 sm:px-5">Constraints</th>
                          <th className="px-3.5 py-2.5 sm:px-5">Reference</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-divider)]">
                        {activeTable.columns.map((col) => (
                          <tr key={col.name}>
                            <td className="px-3.5 py-2.5 font-mono text-[12.5px] font-medium text-[var(--color-text-primary)] sm:px-5">
                              <span className="inline-flex items-center gap-1.5">
                                {activeTable.primaryKey.includes(col.name) && (
                                  <KeyRound
                                    className="h-3 w-3 text-[var(--color-accent)]"
                                    aria-label="Primary key"
                                  />
                                )}
                                <span>{col.name}</span>
                              </span>
                            </td>
                            <td className="px-3.5 py-2.5 font-mono text-[12px] text-[var(--color-accent)] sm:px-5">
                              {col.sqlType ?? col.kind ?? '—'}
                            </td>
                            <td className="px-3.5 py-2.5 text-[12px] text-[var(--color-text-muted)] sm:px-5">
                              <span className="inline-flex flex-wrap gap-x-2">
                                {col.notNull && <span>Required</span>}
                                {col.unique && <span>Unique</span>}
                                {col.default !== null && col.default !== undefined && (
                                  <span className="truncate">Default {col.default}</span>
                                )}
                                {!col.notNull && !col.unique && <span>Nullable</span>}
                              </span>
                            </td>
                            <td className="px-3.5 py-2.5 text-[12px] text-[var(--color-text-muted)] sm:px-5">
                              {col.relation
                                ? `${col.relation.table}.${col.relation.fkColumn}`
                                : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {editor && activeTable && (
                <section className="rounded-2xl border border-[var(--color-accent)]/45 bg-[var(--color-surface-elevated)] p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                        {editor.mode === 'create' ? 'New record' : 'Edit record'}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
                        {env === 'dev' ? 'Development' : 'Production'} ·{' '}
                        <span className="font-mono">{activeTable.name}</span>
                        {requiredColumns.length > 0 && (
                          <>
                            {' '}
                            · required: {requiredColumns.map((c) => c.name).join(', ')}
                          </>
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditor(null);
                        setEditorError(null);
                      }}
                      aria-label="Close record editor"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <textarea
                    value={editor.json}
                    onChange={(e) =>
                      setEditor((current) =>
                        current ? { ...current, json: e.target.value } : current
                      )
                    }
                    rows={8}
                    spellCheck={false}
                    aria-label="Record values as JSON"
                    className="mt-3 w-full resize-y rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 font-mono text-[12.5px] leading-[1.55] text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:bg-[var(--color-surface-elevated)] focus:outline-none"
                  />

                  {editorError && (
                    <p className="mt-2 text-[12px] font-medium text-[var(--color-danger)]">
                      {editorError}
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditor(null)}
                      className="cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSaveEditor()}
                      disabled={saving}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--color-accent-contrast)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {saving ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                      Save record
                    </button>
                  </div>
                </section>
              )}

              <section className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-divider)] px-4 py-3.5 sm:px-5">
                  <div className="flex items-center gap-2">
                    <Rows3 className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.85} />
                    <h3 className="text-[13.5px] font-semibold text-[var(--color-text-primary)]">
                      Records
                    </h3>
                    {total !== null && (
                      <span className="text-[11.5px] tabular-nums text-[var(--color-text-muted)]">
                        {total}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search records"
                      aria-label="Search records"
                      className="h-8 w-[150px] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 text-[12px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:outline-none"
                    />
                    <select
                      value={sort ? `${sort.column}:${sort.dir}` : ''}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (!value) {
                          setSort(null);
                          return;
                        }
                        const [column, dir] = value.split(':');
                        setSort({ column, dir: dir === 'desc' ? 'desc' : 'asc' });
                      }}
                      aria-label="Sort records"
                      className="h-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 text-[12px] text-[var(--color-text-primary)] focus:border-[var(--color-accent)] focus:outline-none"
                    >
                      <option value="">No sort</option>
                      {(activeTable?.columns ?? []).map((col) => (
                        <React.Fragment key={col.name}>
                          <option value={`${col.name}:asc`}>{col.name} ↑</option>
                          <option value={`${col.name}:desc`}>{col.name} ↓</option>
                        </React.Fragment>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setRefreshKey((key) => key + 1)}
                      aria-label="Refresh records"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                    {!isSystemTable && (
                      <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg bg-[var(--color-accent)] px-2.5 text-[12px] font-medium text-[var(--color-accent-contrast)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        New
                      </button>
                    )}
                  </div>
                </div>

                {rowsError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 border-b border-[var(--color-danger-border)] bg-[var(--color-danger-bg)] px-4 py-2.5 text-[12px] text-[var(--color-danger)] sm:px-5"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {rowsError}
                  </div>
                )}

                {rowsLoading ? (
                  <div className="flex items-center justify-center gap-2 px-4 py-10 text-[12.5px] text-[var(--color-text-muted)]">
                    <Loader2 className="h-4 w-4 animate-spin" /> Loading records…
                  </div>
                ) : rows.length === 0 ? (
                  <div className="px-4 py-10 text-center sm:px-5">
                    <p className="text-[13.5px] font-medium text-[var(--color-text-primary)]">
                      No records in{' '}
                      <span className="font-mono">{activeTable?.name ?? 'this table'}</span>
                    </p>
                    <p className="mx-auto mt-1 max-w-[380px] text-[12.5px] text-[var(--color-text-muted)]">
                      {debouncedSearch
                        ? 'No rows match this search in the selected environment.'
                        : 'This table is real and currently empty.'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto overscroll-x-contain">
                    <table className="w-full min-w-[520px] border-collapse text-left text-[12.5px]">
                      <thead>
                        <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-subtle)] font-mono text-[11px] font-medium text-[var(--color-text-muted)]">
                          {displayColumns.map((name) => (
                            <th key={name} className="px-3.5 py-2.5 sm:px-5">
                              {name}
                            </th>
                          ))}
                          {!isSystemTable && (
                            <th className="px-3.5 py-2.5 text-right sm:px-5">
                              Actions
                            </th>
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-divider)]">
                        {rows.map((row, idx) => (
                          <tr key={`row-${offset + idx}`}>
                            {displayColumns.map((name) => (
                              <td
                                key={name}
                                className="max-w-[260px] truncate px-3.5 py-2.5 text-[var(--color-text-secondary)] sm:px-5"
                                title={renderCell(row[name])}
                              >
                                {renderCell(row[name])}
                              </td>
                            ))}
                            {!isSystemTable && (
                              <td className="px-3.5 py-2.5 text-right sm:px-5">
                                <span className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => openEdit(row)}
                                    aria-label="Edit record"
                                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-accent-tint-soft)] hover:text-[var(--color-text-primary)]"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void handleDelete(row)}
                                    aria-label="Delete record"
                                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-danger-bg)] hover:text-[var(--color-danger)]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </span>
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-divider)] px-4 py-2.5 text-[11.5px] text-[var(--color-text-muted)] sm:px-5">
                  <span className="tabular-nums">
                    {rows.length === 0
                      ? 'No rows'
                      : `${pageStart}–${pageEnd}${total !== null ? ` of ${total}` : ''}`}
                    {' · '}
                    {env === 'dev' ? 'Development' : 'Production'}
                  </span>
                  <span className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!canGoBack || rowsLoading}
                      onClick={() => setOffset((value) => Math.max(0, value - PAGE_SIZE))}
                      className="cursor-pointer rounded-md px-2 py-1 font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={!canGoForward || rowsLoading}
                      onClick={() => setOffset((value) => value + PAGE_SIZE)}
                      className="cursor-pointer rounded-md px-2 py-1 font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </span>
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
