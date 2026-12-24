import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShieldCheck,
  LogOut,
  Users,
  CheckCircle2,
  XCircle,
  ClipboardList,
  Search,
  Download,
  FileSpreadsheet,
  Trash2,
  Eye,
  X,
  ArrowLeft,
  RefreshCw,
  AlertCircle,
  Loader2,
  Lock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { eventConfig } from '../config/eventConfig';
import { CoupleMonogram, GoldDivider } from '../components/RoyalOrnaments';

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard data state
  const [rsvps, setRsvps] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'attending' | 'not_attending'

  // Modals
  const [selectedRsvp, setSelectedRsvp] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const verifyAdminAccess = useCallback(async (activeSession) => {
    if (!activeSession?.user || !supabase) {
      setIsAdmin(false);
      return false;
    }

    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', activeSession.user.id)
      .maybeSingle();

    if (error || !data) {
      setIsAdmin(false);
      return false;
    }

    setIsAdmin(true);
    return true;
  }, []);

  const fetchRsvps = useCallback(async () => {
    if (!supabase) return;
    setLoadingData(true);
    setDataError('');
    try {
      const { data, error } = await supabase
        .from('engagement_rsvps')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setDataError(error.message || 'Unable to load RSVP guest list.');
        return;
      }
      setRsvps(data || []);
    } catch (err) {
      setDataError(err.message || 'Unable to load RSVP guest list.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthChecking(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      const activeSession = data?.session || null;
      setSession(activeSession);
      if (activeSession) {
        const ok = await verifyAdminAccess(activeSession);
        if (ok && mounted) {
          await fetchRsvps();
        }
      }
      if (mounted) setAuthChecking(false);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      if (nextSession) {
        const ok = await verifyAdminAccess(nextSession);
        if (ok && mounted) {
          await fetchRsvps();
        }
      } else {
        setIsAdmin(false);
        setRsvps([]);
      }
    });

    return () => {
      mounted = false;
      subscription?.subscription?.unsubscribe();
    };
  }, [verifyAdminAccess, fetchRsvps]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setLoginLoading(true);
    setLoginError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setLoginError(error.message || 'Invalid email or password.');
        return;
      }

      const ok = await verifyAdminAccess(data.session);
      if (!ok) {
        setLoginError(
          'This account is authenticated, but not authorized as an admin in public.admin_users.'
        );
        await supabase.auth.signOut();
        return;
      }

      await fetchRsvps();
      setPassword('');
    } catch (err) {
      setLoginError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    setRsvps([]);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || !supabase) return;
    setDeleting(true);
    try {
      const { error } = await supabase
        .from('engagement_rsvps')
        .delete()
        .eq('id', deleteTarget.id);

      if (error) {
        setDataError(error.message || 'Failed to delete entry.');
      } else {
        setRsvps((prev) => prev.filter((item) => item.id !== deleteTarget.id));
        if (selectedRsvp?.id === deleteTarget.id) setSelectedRsvp(null);
      }
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  // Filtered list
  const filteredRsvps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rsvps.filter((row) => {
      const matchesStatus = statusFilter === 'all' || row.attendance_status === statusFilter;
      const matchesQuery =
        !q ||
        row.guest_name?.toLowerCase().includes(q) ||
        row.mobile_number?.toLowerCase().includes(q) ||
        row.message?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rsvps, searchQuery, statusFilter]);

  // Summary KPIs
  const stats = useMemo(() => {
    const totalSubmissions = rsvps.length;
    const attendingRows = rsvps.filter((r) => r.attendance_status === 'attending');
    const notAttendingRows = rsvps.filter((r) => r.attendance_status === 'not_attending');
    const totalGuestsAttending = attendingRows.reduce(
      (sum, r) => sum + (Number(r.number_of_guests) || 0),
      0
    );
    return {
      totalSubmissions,
      attendingResponses: attendingRows.length,
      totalGuestsAttending,
      notAttendingResponses: notAttendingRows.length,
    };
  }, [rsvps]);

  const responseChartData = [
    { name: 'Attending', count: stats.attendingResponses, color: '#183D2B' },
    { name: 'Not Attending', count: stats.notAttendingResponses, color: '#641D2B' },
  ];

  const guestBarData = [
    { label: 'Total RSVPs', value: stats.totalSubmissions, fill: '#D4AF65' },
    { label: 'Confirmed Guests', value: stats.totalGuestsAttending, fill: '#183D2B' },
    { label: 'Not Attending', value: stats.notAttendingResponses, fill: '#641D2B' },
  ];

  // Export CSV (UTF-8 BOM so Marathi/Devanagari opens properly in Excel)
  const exportCsv = () => {
    const headers = [
      'Guest Name',
      'Number of Guests',
      'Attendance Status',
      'Message',
      'Submitted At (IST)',
    ];
    const rows = filteredRsvps.map((r) => [
      escapeCsvCell(r.guest_name),
      escapeCsvCell(r.number_of_guests),
      escapeCsvCell(r.attendance_status === 'attending' ? 'Attending' : 'Not Attending'),
      escapeCsvCell(r.message || ''),
      escapeCsvCell(formatDate(r.created_at)),
    ]);

    const csvContent =
      '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows.map((row) => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sharvil-sayli-rsvps-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Export Excel (.xlsx) — dynamically imported to keep main site bundle lean
  const exportExcel = async () => {
    const XLSX = await import('xlsx');
    const formatted = filteredRsvps.map((r) => ({
      'Guest Name': r.guest_name,
      'Number of Guests': r.number_of_guests,
      'Attendance Status': r.attendance_status === 'attending' ? 'Attending' : 'Not Attending',
      Message: r.message || '',
      'Submitted At (IST)': formatDate(r.created_at),
    }));
    const worksheet = XLSX.utils.json_to_sheet(formatted);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Guest List');
    XLSX.writeFile(workbook, `sharvil-sayli-rsvps-${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  // Loading state
  if (authChecking) {
    return (
      <div className="peshwai-paper flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#641D2B]" />
      </div>
    );
  }

  // Missing Supabase Configuration Notice
  if (!isSupabaseConfigured) {
    return (
      <div className="peshwai-paper flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="gold-border-frame max-w-lg rounded-3xl bg-[#FFF9EF] p-8 text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-[#641D2B]" />
          <h1 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-[#641D2B]">
            Supabase Setup Required
          </h1>
          <GoldDivider className="mx-auto my-3 h-4 w-36" />
          <p className="text-sm leading-relaxed text-[#5C3D39]">
            Connect your Supabase project by adding <code className="rounded bg-[#F5E6CB] px-1.5 py-0.5 text-xs">VITE_SUPABASE_URL</code> and{' '}
            <code className="rounded bg-[#F5E6CB] px-1.5 py-0.5 text-xs">VITE_SUPABASE_ANON_KEY</code> to your <code className="rounded bg-[#F5E6CB] px-1.5 py-0.5 text-xs">.env</code> file, then run{' '}
            <code className="rounded bg-[#F5E6CB] px-1.5 py-0.5 text-xs">supabase/schema.sql</code> in the Supabase SQL Editor.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#641D2B] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FFF4DF] uppercase transition hover:bg-[#4A131E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Invitation</span>
          </Link>
        </div>
      </div>
    );
  }

  // Admin Login Screen
  if (!session || !isAdmin) {
    return (
      <div className="maroon-velvet flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="gold-border-frame peshwai-paper w-full max-w-md rounded-3xl p-8 text-center"
        >
          <CoupleMonogram className="mx-auto h-12 w-16" color="#641D2B" accent="#B08B42" />
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF65]/60 bg-[#641D2B]/8 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#641D2B] uppercase">
            <Lock className="h-3 w-3" />
            <span>Secure Admin Portal</span>
          </div>
          <h1 className="mt-3 font-[var(--font-display)] text-2xl font-semibold text-[#641D2B]">
            {eventConfig.couple.displayEnglish}
          </h1>
          <p className="text-xs text-[#6C4D46]">Sign in with your authorized Supabase admin account</p>
          <GoldDivider className="mx-auto my-4 h-4 w-36" />

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="mb-1 block text-xs font-semibold tracking-wider text-[#641D2B] uppercase">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                autoComplete="email"
                className="w-full rounded-xl border border-[#D4AF65]/60 bg-[#FFFDF8] px-4 py-3 text-sm text-[#3E1C22] outline-none focus:border-[#641D2B] focus:ring-2 focus:ring-[#D4AF65]/35"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold tracking-wider text-[#641D2B] uppercase">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#D4AF65]/60 bg-[#FFFDF8] px-4 py-3 text-sm text-[#3E1C22] outline-none focus:border-[#641D2B] focus:ring-2 focus:ring-[#D4AF65]/35"
              />
            </div>

            {loginError && (
              <div className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2.5 text-xs text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4AF65] bg-[#641D2B] py-3 text-xs font-semibold tracking-[0.18em] text-[#FFF4DF] uppercase shadow-lg transition hover:bg-[#4A131E] disabled:opacity-65"
            >
              {loginLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#F1D899]" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-[#F1D899]" />
              )}
              <span>{loginLoading ? 'Verifying...' : 'Sign In'}</span>
            </button>
          </form>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#641D2B] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Invitation Website</span>
          </Link>
        </motion.div>
      </div>
    );
  }

  // Authenticated Admin Dashboard View
  return (
    <div className="peshwai-paper min-h-screen text-[#3E1C22]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF65]/50 bg-[#641D2B] text-[#FFF4DF] shadow-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[#F1D899]" />
            <div>
              <h1 className="font-[var(--font-display)] text-sm font-semibold tracking-[0.16em] uppercase sm:text-base">
                {eventConfig.couple.displayEnglish} — RSVP Admin
              </h1>
              <p className="hidden text-[11px] text-[#F1D899]/80 sm:block">{session.user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF65]/50 px-3 py-1.5 text-xs font-medium text-[#FFF4DF] transition hover:bg-[#4A131E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D4AF65] px-3.5 py-1.5 text-xs font-bold text-[#4A131E] transition hover:bg-[#F1D899]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Error Notice */}
        {dataError && (
          <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Total RSVP Submissions"
            value={stats.totalSubmissions}
            subtitle="All unique responses"
            icon={ClipboardList}
            accent="bg-[#641D2B] text-[#F1D899]"
          />
          <KpiCard
            title="Total Guests Attending"
            value={stats.totalGuestsAttending}
            subtitle={`Across ${stats.attendingResponses} confirming families`}
            icon={Users}
            accent="bg-[#183D2B] text-[#F1D899]"
          />
          <KpiCard
            title="Attending Responses"
            value={stats.attendingResponses}
            subtitle="Confirmed yes"
            icon={CheckCircle2}
            accent="bg-[#1F5139] text-[#FFF4DF]"
          />
          <KpiCard
            title="Not Attending"
            value={stats.notAttendingResponses}
            subtitle="Sent warm wishes"
            icon={XCircle}
            accent="bg-[#8B273A] text-[#FFF4DF]"
          />
        </div>

        {/* Analytics Charts */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#D4AF65]/55 bg-[#FFF9EF] p-5 shadow-sm sm:p-6">
            <h2 className="font-[var(--font-display)] text-sm font-semibold tracking-[0.14em] text-[#641D2B] uppercase">
              Attendance Response Split
            </h2>
            <p className="text-xs text-[#6C4D46]">Attending vs Not Attending responses</p>
            <div className="mt-4 h-60 w-full">
              {stats.totalSubmissions === 0 ? (
                <EmptyChartState />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={responseChartData}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={86}
                      paddingAngle={4}
                    >
                      {responseChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
            <div className="mt-2 flex items-center justify-center gap-6 text-xs font-medium">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#183D2B]" />
                Attending ({stats.attendingResponses})
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#641D2B]" />
                Not Attending ({stats.notAttendingResponses})
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D4AF65]/55 bg-[#FFF9EF] p-5 shadow-sm sm:p-6">
            <h2 className="font-[var(--font-display)] text-sm font-semibold tracking-[0.14em] text-[#641D2B] uppercase">
              Guest Headcount Overview
            </h2>
            <p className="text-xs text-[#6C4D46]">Live summary of responses and total guests</p>
            <div className="mt-4 h-64 w-full">
              {stats.totalSubmissions === 0 ? (
                <EmptyChartState />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={guestBarData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                    <XAxis dataKey="label" tick={{ fill: '#5C3D39', fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fill: '#5C3D39', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={68}>
                      {guestBarData.map((entry) => (
                        <Cell key={entry.label} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* Guest List Controls */}
        <div className="mt-8 rounded-2xl border border-[#D4AF65]/55 bg-[#FFF9EF] shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#D4AF65]/35 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-[var(--font-display)] text-base font-semibold tracking-[0.12em] text-[#641D2B] uppercase">
                Guest List ({filteredRsvps.length})
              </h2>
              <p className="text-xs text-[#6C4D46]">Search, filter, inspect, export, or remove entries</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search */}
              <div className="relative flex-1 sm:flex-none">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#B08B42]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guest name..."
                  className="w-full rounded-xl border border-[#D4AF65]/60 bg-[#FFFDF8] py-2 pr-3 pl-9 text-sm text-[#3E1C22] outline-none focus:border-[#641D2B] sm:w-56"
                />
              </div>

              {/* Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-[#D4AF65]/60 bg-[#FFFDF8] px-3 py-2 text-sm text-[#3E1C22] outline-none focus:border-[#641D2B]"
                aria-label="Filter by attendance status"
              >
                <option value="all">All Responses</option>
                <option value="attending">Attending</option>
                <option value="not_attending">Not Attending</option>
              </select>

              {/* Refresh */}
              <button
                type="button"
                onClick={fetchRsvps}
                disabled={loadingData}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D4AF65]/60 bg-[#FFFDF8] px-3 py-2 text-xs font-semibold text-[#641D2B] transition hover:bg-[#D4AF65]/15"
                title="Refresh list"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              {/* Export CSV */}
              <button
                type="button"
                onClick={exportCsv}
                disabled={filteredRsvps.length === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#183D2B] px-3.5 py-2 text-xs font-semibold text-[#FFF4DF] transition hover:bg-[#102B1E] disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5 text-[#F1D899]" />
                <span>CSV</span>
              </button>

              {/* Export Excel */}
              <button
                type="button"
                onClick={exportExcel}
                disabled={filteredRsvps.length === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#641D2B] px-3.5 py-2 text-xs font-semibold text-[#FFF4DF] transition hover:bg-[#4A131E] disabled:opacity-50"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#F1D899]" />
                <span>Excel</span>
              </button>
            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            {loadingData ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-7 w-7 animate-spin text-[#641D2B]" />
              </div>
            ) : filteredRsvps.length === 0 ? (
              <div className="py-14 text-center text-sm text-[#6C4D46]">
                {rsvps.length === 0
                  ? 'No RSVP submissions yet. Share your invitation link to start receiving responses!'
                  : 'No guests match your current search or filter.'}
              </div>
            ) : (
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D4AF65]/40 bg-[#F5E6CB]/55 text-[11px] font-semibold tracking-[0.14em] text-[#641D2B] uppercase">
                    <th className="px-5 py-3.5">Guest Name</th>
                    <th className="px-5 py-3.5">Guests</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Submitted (IST)</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4AF65]/25">
                  {filteredRsvps.map((row) => (
                    <tr key={row.id} className="transition hover:bg-[#F5E6CB]/25">
                      <td className="px-5 py-4 font-semibold text-[#3E1C22]">
                        {row.guest_name}
                        {row.message && (
                          <p className="mt-0.5 max-w-xs truncate text-xs font-normal text-[#6C4D46]">
                            “{row.message}”
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#641D2B]">
                        {row.attendance_status === 'attending' ? row.number_of_guests : '—'}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            row.attendance_status === 'attending'
                              ? 'bg-[#183D2B]/12 text-[#183D2B]'
                              : 'bg-[#641D2B]/12 text-[#641D2B]'
                          }`}
                        >
                          {row.attendance_status === 'attending' ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5" />
                          )}
                          {row.attendance_status === 'attending' ? 'Attending' : 'Not Attending'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#6C4D46]">
                        {formatDate(row.created_at)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedRsvp(row)}
                            className="cursor-pointer rounded-lg border border-[#D4AF65]/50 p-2 text-[#183D2B] transition hover:bg-[#183D2B] hover:text-[#FFF4DF]"
                            title="View details"
                            aria-label={`View RSVP details for ${row.guest_name}`}
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(row)}
                            className="cursor-pointer rounded-lg border border-red-200 p-2 text-red-700 transition hover:bg-red-700 hover:text-white"
                            title="Delete entry"
                            aria-label={`Delete RSVP for ${row.guest_name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      {/* Individual RSVP Detail Modal */}
      <AnimatePresence>
        {selectedRsvp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRsvp(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0B12]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="gold-border-frame peshwai-paper relative w-full max-w-md rounded-3xl p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedRsvp(null)}
                className="absolute top-4 right-4 cursor-pointer rounded-full border border-[#D4AF65]/60 p-1.5 text-[#641D2B] hover:bg-[#641D2B] hover:text-[#FFF4DF]"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#641D2B]">
                RSVP Details
              </h3>
              <GoldDivider className="my-3 h-4 w-32" />
              <dl className="space-y-3 text-sm">
                <DetailRow label="Guest Name" value={selectedRsvp.guest_name} />
                {selectedRsvp.mobile_number && (
                  <DetailRow label="Mobile Number" value={selectedRsvp.mobile_number} />
                )}
                <DetailRow
                  label="Attendance"
                  value={
                    selectedRsvp.attendance_status === 'attending'
                      ? 'Joyfully Attending'
                      : 'Not Attending'
                  }
                />
                <DetailRow
                  label="Number of Guests"
                  value={
                    selectedRsvp.attendance_status === 'attending'
                      ? String(selectedRsvp.number_of_guests)
                      : '—'
                  }
                />
                <DetailRow label="Submitted At (IST)" value={formatDate(selectedRsvp.created_at)} />
                <DetailRow
                  label="Message / Blessings"
                  value={selectedRsvp.message || 'No message provided'}
                />
              </dl>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !deleting && setDeleteTarget(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0B12]/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="gold-border-frame w-full max-w-sm rounded-3xl bg-[#FFF9EF] p-6 text-center"
            >
              <Trash2 className="mx-auto h-9 w-9 text-red-700" />
              <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[#641D2B]">
                Delete RSVP Entry?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5C3D39]">
                This will permanently remove <strong>{deleteTarget.guest_name}</strong>&apos;s RSVP
                record from the guest list.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteTarget(null)}
                  className="cursor-pointer rounded-full border border-[#D4AF65]/60 px-5 py-2 text-xs font-semibold text-[#641D2B] hover:bg-[#F5E6CB]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-700 px-5 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                >
                  {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Delete</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function KpiCard({ title, value, subtitle, icon: Icon, accent }) {
  return (
    <div className="rounded-2xl border border-[#D4AF65]/55 bg-[#FFF9EF] p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6C4D46] uppercase">
            {title}
          </p>
          <p className="mt-2 font-[var(--font-display)] text-3xl font-bold text-[#641D2B]">
            {value}
          </p>
          <p className="mt-1 text-xs text-[#7D6059]">{subtitle}</p>
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="rounded-xl bg-[#FFFDF8] p-3 ring-1 ring-[#D4AF65]/30">
      <dt className="text-[10px] font-semibold tracking-[0.14em] text-[#B08B42] uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-[#3E1C22]">{value}</dd>
    </div>
  );
}

function EmptyChartState() {
  return (
    <div className="flex h-full items-center justify-center text-xs text-[#7D6059]">
      Attendance chart will appear once RSVPs are received.
    </div>
  );
}
