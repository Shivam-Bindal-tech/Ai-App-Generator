import React, { useState, useMemo, useEffect } from 'react';
import { TableComponentConfig } from '../../types/schema';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, Inbox } from 'lucide-react';

interface TableRendererProps {
  config: TableComponentConfig;
}

type SortOrder = 'asc' | 'desc' | null;

export const TableRenderer: React.FC<TableRendererProps> = React.memo(({ config }) => {
  // Add defensive fallback destructuring to prevent crash on undefined props configs
  const {
    title = 'Records',
    columns = [],
    dataSource = [],
    pageSize = 5,
    searchPlaceholder = 'Search records...',
  } = config.props || {};

  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Reset active page index back to 1 when the dataset size changes
  const dataSourceLength = dataSource.length;
  useEffect(() => {
    setCurrentPage(1);
  }, [dataSourceLength]);

  // Reset page when search changes
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Handle header sorting click
  const handleSort = (key: string, sortable?: boolean) => {
    if (!sortable) return;

    if (sortKey !== key) {
      setSortKey(key);
      setSortOrder('asc');
    } else if (sortOrder === 'asc') {
      setSortOrder('desc');
    } else {
      setSortKey(null);
      setSortOrder(null);
    }
    setCurrentPage(1);
  };

  // Filter columns that are marked searchable, or use all columns if none are specifically marked
  const searchableKeys = useMemo(() => {
    const keys = columns.filter((col) => col.searchable).map((col) => col.key);
    return keys.length > 0 ? keys : columns.map((col) => col.key);
  }, [columns]);

  // Apply filtering (search) and sorting locally
  const processedData = useMemo(() => {
    let result = [...dataSource];

    // 1. Apply Search Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter((row) =>
        searchableKeys.some((key) => {
          const val = row[key];
          return val !== undefined && val !== null && String(val).toLowerCase().includes(query);
        })
      );
    }

    // 2. Apply Sort Ordering
    if (sortKey && sortOrder) {
      result.sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];

        if (valA === undefined || valA === null) return 1;
        if (valB === undefined || valB === null) return -1;

        const stringA = String(valA).toLowerCase();
        const stringB = String(valB).toLowerCase();

        // Attempt numeric sorting
        const numA = parseFloat(stringA);
        const numB = parseFloat(stringB);
        if (!isNaN(numA) && !isNaN(numB)) {
          return sortOrder === 'asc' ? numA - numB : numB - numA;
        }

        // Standard string alphabetical sort
        if (stringA < stringB) return sortOrder === 'asc' ? -1 : 1;
        if (stringA > stringB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [dataSource, searchQuery, searchableKeys, sortKey, sortOrder]);

  // Apply pagination sizing
  const totalPages = Math.max(Math.ceil(processedData.length / pageSize), 1);

  // Guard current page boundary
  const activePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const startIdx = (activePage - 1) * pageSize;
    return processedData.slice(startIdx, startIdx + pageSize);
  }, [processedData, activePage, pageSize]);

  const showSearch = columns.some((col) => col.searchable) || dataSource.length > 0;

  // Header render support
  const renderSortIcon = (key: string, sortable?: boolean) => {
    if (!sortable) return null;
    if (sortKey !== key) {
      return (
        <ArrowUpDown className="h-3 w-3 text-slate-400 dark:text-slate-500 shrink-0 ml-1.5" />
      );
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="h-3 w-3 text-indigo-600 dark:text-indigo-400 shrink-0 ml-1.5" />
    ) : (
      <ArrowDown className="h-3 w-3 text-indigo-600 dark:text-indigo-400 shrink-0 ml-1.5" />
    );
  };

  return (
    <div className="w-full">
      <Card
        title={title}
        headerAction={
          showSearch && (
            <div className="relative w-48 sm:w-64 max-w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <Search className="h-4 w-4" />
              </span>
              <Input
                type="text"
                placeholder={searchPlaceholder}
                aria-label="Search dataset"
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-9 py-1.5 text-xs bg-slate-50 dark:bg-slate-950/40 rounded-lg hover:border-slate-300 dark:hover:border-slate-800 focus-visible:ring-2 focus-visible:ring-indigo-500"
                containerClassName="w-full space-y-0"
              />
            </div>
          )
        }
      >
        <div className="overflow-x-auto -mx-5 -my-5">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden border-t dark:border-slate-850">
              <table
                className="min-w-full divide-y divide-slate-200 dark:divide-slate-800"
                aria-label={title}
              >
                <thead className="bg-slate-55 dark:bg-slate-900/50">
                  <tr>
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        onClick={() => handleSort(col.key, col.sortable)}
                        onKeyDown={(e) => {
                          if (col.sortable && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            handleSort(col.key, col.sortable);
                          }
                        }}
                        tabIndex={col.sortable ? 0 : undefined}
                        role={col.sortable ? 'button' : undefined}
                        aria-label={
                          col.sortable
                            ? `Sort by ${col.header}. ${
                                sortKey === col.key
                                  ? `Sorted ${sortOrder === 'asc' ? 'ascending' : 'descending'}`
                                  : 'Not sorted'
                              }`
                            : undefined
                        }
                        scope="col"
                        className={`px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider select-none focus-visible:bg-slate-100 dark:focus-visible:bg-slate-800 focus:outline-none ${
                          col.sortable
                            ? 'cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors'
                            : ''
                        }`}
                      >
                        <div className="flex items-center">
                          {col.header}
                          {renderSortIcon(col.key, col.sortable)}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {paginatedData.length > 0 ? (
                    paginatedData.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 transition-colors"
                      >
                        {columns.map((col) => {
                          const value = row[col.key];
                          return (
                            <td
                              key={col.key}
                              className="px-6 py-4 whitespace-nowrap text-sm text-slate-800 dark:text-slate-250 font-medium"
                            >
                              {value === null || value === undefined ? (
                                <span className="text-xs text-slate-400 italic">-</span>
                              ) : typeof value === 'boolean' ? (
                                <span
                                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-2xs font-semibold ${
                                    value
                                      ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400'
                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                                  }`}
                                >
                                  {value ? 'Yes' : 'No'}
                                </span>
                              ) : (
                                String(value)
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={columns.length} className="px-6 py-12">
                        <div className="flex flex-col items-center justify-center text-center space-y-3">
                          <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
                            <Inbox className="h-6 w-6" />
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                              No Records Found
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-450 max-w-xs">
                              {searchQuery
                                ? "We couldn't find matches for that search. Try another query."
                                : 'This component currently does not contain any database records.'}
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Table Pagination footer block */}
        {processedData.length > pageSize && (
          <div className="mt-5 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing{' '}
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {(activePage - 1) * pageSize + 1}
              </span>{' '}
              to{' '}
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {Math.min(activePage * pageSize, processedData.length)}
              </span>{' '}
              of{' '}
              <span className="font-bold text-slate-700 dark:text-slate-300">
                {processedData.length}
              </span>{' '}
              records
            </span>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={activePage === 1}
                aria-label="Previous Page"
              >
                Previous
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={activePage === totalPages}
                aria-label="Next Page"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
});

TableRenderer.displayName = 'TableRenderer';
