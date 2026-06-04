'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore, FormSubmission } from '../store/appStore';
import { useDebounce } from '../hooks/useDebounce';
import { TEMPLATES } from '../config/templates';
import { DynamicRenderer } from '../components/renderer/DynamicRenderer';
import { Button } from '../components/common/Button';
import {
  FileJson,
  Play,
  CheckCircle2,
  AlertCircle,
  Terminal,
  Trash2,
  Layout,
  Sliders,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

export default function Home() {
  const {
    rawJson,
    parsedConfig,
    validationErrors,
    formSubmissions,
    activeTemplate,
    loadTemplate,
    setRawJson,
    clearSubmissions,
  } = useAppStore();

  // Local state for the text area editor, debounced before updating the Zustand store
  const [localJson, setLocalJson] = useState(rawJson);
  const debouncedJson = useDebounce(localJson, 300);
  
  // Track open/close state of the database logs telemetry panel
  const [isConsoleOpen, setIsConsoleOpen] = useState(true);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLPreElement>(null);

  // Synchronize textarea scroll position to line numbers block
  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  // Intercept Tab key in editor textarea to insert 2 spaces
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      const newValue = localJson.substring(0, start) + '  ' + localJson.substring(end);
      setLocalJson(newValue);

      // Reset selection coordinates on next repaint
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  // Sync local text area when templates are loaded
  useEffect(() => {
    setLocalJson(rawJson);
  }, [rawJson]);

  // Sync debounced edits into Zustand store for parsing and validation
  useEffect(() => {
    setRawJson(debouncedJson);
  }, [debouncedJson, setRawJson]);

  // Reset/Clear local data submissions
  const handleClearLogs = () => {
    clearSubmissions();
  };

  // Generate line numbers for the text editor
  const lineCount = localJson.split('\n').length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1).join('\n');

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans select-none antialiased">
      {/* Header */}
      <header className="h-16 shrink-0 bg-slate-950 border-b border-slate-800 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5">
              AI App Generator
              <span className="text-3xs bg-indigo-500/20 text-indigo-400 border border-indigo-550/30 px-2 py-0.5 rounded-full font-semibold">
                v1.0 (Engine)
              </span>
            </h1>
            <p className="text-4xs sm:text-2xs text-slate-500 hidden sm:block">
              Metadata-Driven Dynamic Rendering Engine
            </p>
          </div>
        </div>

        {/* Template Selectors */}
        <div className="flex items-center gap-2">
          <span className="text-2xs font-bold text-slate-400 hidden md:inline">
            Load Blueprint:
          </span>
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1 gap-1">
            {Object.entries(TEMPLATES).map(([key, template]) => (
              <button
                key={key}
                onClick={() => loadTemplate(key)}
                className={`px-3 py-1.5 rounded-md text-2xs font-bold transition-all ${
                  activeTemplate === key
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Workspace split panel */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Side: JSON Schema Editor */}
        <section className="w-full md:w-[45%] lg:w-[40%] flex flex-col border-b md:border-b-0 md:border-r border-slate-800 overflow-hidden bg-slate-950">
          <div className="h-11 border-b border-slate-800 bg-slate-950/80 px-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 text-slate-350">
              <FileJson className="h-4 w-4 text-indigo-455" />
              <span className="text-xs font-bold tracking-wide">JSON CONFIGURATION</span>
            </div>
            
            {validationErrors.length === 0 ? (
              <div className="flex items-center gap-1 text-emerald-450 text-2xs font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Configuration OK</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-red-400 text-2xs font-bold bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{validationErrors.length} Errors Found</span>
              </div>
            )}
          </div>

          {/* Code Textarea Panel */}
          <div className="flex-1 flex overflow-hidden font-mono relative">
            {/* Line numbers panel */}
            <pre
              ref={lineNumbersRef}
              className="select-none text-right px-3 py-4 text-slate-600 bg-slate-950 text-xs leading-6 border-r border-slate-900 overflow-y-hidden"
            >
              {lineNumbers}
            </pre>
            
            {/* Textarea */}
            <textarea
              ref={editorRef}
              value={localJson}
              onChange={(e) => setLocalJson(e.target.value)}
              onScroll={handleScroll}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              aria-label="JSON Configuration Editor"
              className="flex-1 p-4 bg-slate-950 text-slate-200 text-xs leading-6 resize-none focus:outline-none overflow-y-auto whitespace-pre font-mono font-medium tab-size-2 focus-visible:ring-1 focus-visible:ring-indigo-500"
              style={{ tabSize: 2 }}
            />
          </div>

          {/* Validation Log Pane */}
          {validationErrors.length > 0 && (
            <div className="max-h-48 border-t border-red-900/40 bg-red-950/15 overflow-y-auto shrink-0 animate-fade-in p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-red-400">
                <AlertCircle className="h-4 w-4" />
                <span>Zod Parser Validation Log</span>
              </div>
              <ul className="space-y-1.5">
                {validationErrors.map((err, idx) => (
                  <li key={idx} className="text-3xs font-mono text-red-300 flex items-start gap-1">
                    <span className="text-red-500 font-bold select-none shrink-0">•</span>
                    <div className="flex-1 select-text">
                      <span className="font-semibold text-red-400">{err.path}:</span> {err.message}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Right Side: Generated Application output */}
        <section className="flex-1 flex flex-col overflow-hidden bg-slate-900 relative">
          <div className="h-11 border-b border-slate-800 bg-slate-900/60 px-5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 text-slate-350">
              <Layout className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-bold tracking-wide">
                WORKSPACE PREVIEW: {parsedConfig?.title || 'Untitled Application'}
              </span>
            </div>
            
            {parsedConfig?.theme && (
              <div className="text-4xs sm:text-2xs bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400 font-semibold select-none uppercase">
                Theme: {parsedConfig.theme}
              </div>
            )}
          </div>

          {/* Application Workspace Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="max-w-4xl mx-auto space-y-6">
              {parsedConfig ? (
                // Sync configurations theme injection container
                <div
                  className={`transition-all duration-300 rounded-2xl border ${
                    parsedConfig.theme === 'dark'
                      ? 'dark bg-slate-950 border-slate-850 p-6 md:p-8 shadow-2xl text-slate-100 shadow-slate-950/50'
                      : 'bg-slate-50 border-slate-200 p-6 md:p-8 shadow-sm text-slate-900'
                  }`}
                >
                  {/* Dynamic Workspace Header */}
                  <div className="mb-6 pb-6 border-b border-slate-200 dark:border-slate-850">
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                      {parsedConfig.title}
                    </h1>
                    {parsedConfig.description && (
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {parsedConfig.description}
                      </p>
                    )}
                  </div>

                  {/* Render Root Layout component */}
                  <DynamicRenderer config={parsedConfig.root} />
                </div>
              ) : (
                /* Malformed Schema Placeholder fallback screen */
                <div className="p-8 border border-dashed border-red-500/20 bg-red-500/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 py-16">
                  <div className="p-3 bg-red-500/10 rounded-full text-red-500 border border-red-500/20">
                    <AlertCircle className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-red-400">
                      Cannot Render Application
                    </h3>
                    <p className="text-xs text-slate-450 max-w-sm">
                      The current JSON structure contains compilation or schema errors. Resolve all issues in the Left editor log pane to restore output rendering.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submissions drawer / logs telemetry database */}
          <div
            className={`border-t border-slate-850 bg-slate-950 shrink-0 transition-all duration-300 ease-in-out ${
              isConsoleOpen ? 'h-64' : 'h-11'
            } flex flex-col overflow-hidden`}
          >
            {/* Console Drawer Header */}
            <div
              onClick={() => setIsConsoleOpen(!isConsoleOpen)}
              className="h-11 border-b border-slate-850 bg-slate-950/65 px-4 flex items-center justify-between shrink-0 cursor-pointer hover:bg-slate-900 transition-colors select-none"
            >
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-indigo-400" />
                <span className="text-xs font-bold tracking-wide">
                  CRM SUBMISSIONS LOGS (TELEMETRY)
                </span>
                <span className="text-3xs bg-slate-800 border border-slate-700 text-slate-350 font-bold px-2 py-0.5 rounded-full select-none">
                  {Object.values(formSubmissions).flat().length} Entries
                </span>
              </div>
              <div className="flex items-center gap-3">
                {Object.values(formSubmissions).flat().length > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClearLogs();
                    }}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1 font-bold text-3xs focus:outline-none"
                    title="Clear Database Logs"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Flush Logs</span>
                  </button>
                )}
                <span className="text-xs text-slate-500 select-none">
                  {isConsoleOpen ? 'Minimize' : 'Expand'}
                </span>
              </div>
            </div>

            {/* Submissions list body */}
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-slate-300 space-y-3">
              {Object.keys(formSubmissions).length > 0 ? (
                Object.entries(formSubmissions).map(([formId, submissions]) =>
                  submissions.map((sub: FormSubmission) => (
                    <div
                      key={sub.id}
                      className="border border-slate-850 rounded-lg bg-slate-900/50 p-3.5 space-y-2 animate-fade-in"
                    >
                      <div className="flex justify-between items-center text-3xs border-b border-slate-850 pb-1.5">
                        <span className="font-semibold text-indigo-400 flex items-center gap-1">
                          <Sliders className="h-3.5 w-3.5" />
                          Form Source ID: {formId}
                        </span>
                        <span className="text-slate-500 font-medium">
                          Timestamp: {sub.timestamp}
                        </span>
                      </div>
                      <pre className="text-2xs text-emerald-450 overflow-x-auto select-text">
                        {JSON.stringify(sub.data, null, 2)}
                      </pre>
                    </div>
                  ))
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-2 text-slate-600">
                  <Terminal className="h-6 w-6" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-slate-550">
                      Telemetry Stream Idle
                    </p>
                    <p className="text-4xs max-w-xs leading-relaxed text-slate-550/90">
                      Submit any form inside the Workspace Preview. Output database payloads will stream instantly into this developer console log.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
