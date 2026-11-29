import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, XCircle } from 'lucide-react';

interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  nextBirthdayDays: number;
  nextBirthdayDateStr: string;
}

function parseIsoDate(str: string): Date | null {
  if (!str) return null;
  const parts = str.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const [y, m, d] = parts;
  return new Date(Date.UTC(y, m - 1, d));
}

function computeAge(dob: Date, ref: Date): AgeBreakdown | null {
  if (dob.getTime() > ref.getTime()) return null;

  let years = ref.getUTCFullYear() - dob.getUTCFullYear();
  let months = ref.getUTCMonth() - dob.getUTCMonth();
  let days = ref.getUTCDate() - dob.getUTCDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(
      Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 0)
    ).getUTCDate();
    days += prevMonthLastDay;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.floor((ref.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  // Next birthday relative to ref date
  let nextBday = new Date(Date.UTC(ref.getUTCFullYear(), dob.getUTCMonth(), dob.getUTCDate()));
  if (nextBday.getTime() <= ref.getTime()) {
    nextBday = new Date(Date.UTC(ref.getUTCFullYear() + 1, dob.getUTCMonth(), dob.getUTCDate()));
  }
  const nextBirthdayDays = Math.round(
    (nextBday.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24)
  );
  const nextBirthdayDateStr = nextBday.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalMonths,
    nextBirthdayDays,
    nextBirthdayDateStr,
  };
}

export function AgeCalculator() {
  const todayIso = new Date().toISOString().split('T')[0];

  const [dobStr, setDobStr] = useState('2002-05-15');
  const [refStr, setRefStr] = useState(todayIso);

  const [eligibilityMode, setEligibilityMode] = useState(true);
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(27);
  const [relaxationYears, setRelaxationYears] = useState(0);

  const result = useMemo(() => {
    const dob = parseIsoDate(dobStr);
    const ref = parseIsoDate(refStr);
    if (!dob || !ref) return null;
    return computeAge(dob, ref);
  }, [dobStr, refStr]);

  const eligibility = useMemo(() => {
    if (!result || !eligibilityMode) return null;
    const effectiveMax = maxAge + relaxationYears;
    const exactYearsFloat = result.years + result.months / 12 + result.days / 365.25;
    const meetsMin = result.years >= minAge;
    const meetsMax =
      result.years < effectiveMax ||
      (result.years === effectiveMax && result.months === 0 && result.days === 0);

    return {
      eligible: meetsMin && meetsMax,
      effectiveMax,
      meetsMin,
      meetsMax,
      exactYearsFloat: exactYearsFloat.toFixed(2),
    };
  }, [result, eligibilityMode, minAge, maxAge, relaxationYears]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Inputs */}
      <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-[#E2E8F0]">
          <Calendar className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
          <h2 className="font-display text-base font-semibold text-[#172033]">
            Date &amp; Eligibility Inputs
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="age-dob" className="block text-xs font-medium text-slate-700 mb-1">
              Date of Birth
            </label>
            <input
              id="age-dob"
              type="date"
              value={dobStr}
              max={refStr}
              onChange={(e) => setDobStr(e.target.value)}
              className="w-full px-3 py-2.5 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
            />
          </div>

          <div>
            <label htmlFor="age-ref" className="block text-xs font-medium text-slate-700 mb-1">
              Calculate Age On (Exam Cut-Off Date)
            </label>
            <input
              id="age-ref"
              type="date"
              value={refStr}
              onChange={(e) => setRefStr(e.target.value)}
              className="w-full px-3 py-2.5 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                { label: 'Today', val: todayIso },
                { label: '01 Jan 2027', val: '2027-01-01' },
                { label: '01 Aug 2026', val: '2026-08-01' },
                { label: '01 Jul 2026', val: '2026-07-01' },
              ].map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => setRefStr(q.val)}
                  className={`px-2.5 py-1 text-xs rounded-md border ${
                    refStr === q.val
                      ? 'bg-[#155EEF] text-white border-[#155EEF]'
                      : 'bg-slate-50 text-slate-700 border-[#E2E8F0] hover:bg-slate-100'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Eligibility Mode */}
        <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-semibold text-[#172033]">
              Exam Eligibility Check Mode
            </span>
            <input
              type="checkbox"
              checked={eligibilityMode}
              onChange={(e) => setEligibilityMode(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-[#155EEF]"
            />
          </label>

          {eligibilityMode && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="age-min" className="block text-xs font-medium text-slate-700 mb-1">
                    Min Age (Years)
                  </label>
                  <input
                    id="age-min"
                    type="number"
                    min={14}
                    max={60}
                    value={minAge}
                    onChange={(e) => setMinAge(Math.max(10, parseInt(e.target.value || '18', 10)))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="age-max" className="block text-xs font-medium text-slate-700 mb-1">
                    Max Age (Years)
                  </label>
                  <input
                    id="age-max"
                    type="number"
                    min={16}
                    max={70}
                    value={maxAge}
                    onChange={(e) => setMaxAge(Math.max(16, parseInt(e.target.value || '27', 10)))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="age-relax" className="block text-xs font-medium text-slate-700 mb-1">
                  Category Age Relaxation (Configurable)
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {[
                    { label: 'Unreserved (0 yr)', yrs: 0 },
                    { label: 'OBC (+3 yrs)', yrs: 3 },
                    { label: 'SC/ST (+5 yrs)', yrs: 5 },
                    { label: 'PwBD (+10 yrs)', yrs: 10 },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setRelaxationYears(opt.yrs)}
                      className={`px-2.5 py-1 text-xs rounded-md border ${
                        relaxationYears === opt.yrs
                          ? 'bg-[#155EEF]/10 text-[#155EEF] border-[#155EEF]'
                          : 'bg-slate-50 text-slate-700 border-[#E2E8F0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <input
                  id="age-relax"
                  type="number"
                  min={0}
                  max={20}
                  value={relaxationYears}
                  onChange={(e) => setRelaxationYears(Math.max(0, parseInt(e.target.value || '0', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-7 space-y-4">
        {!result ? (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900">
            Please ensure the Date of Birth is earlier than or equal to the Reference Cut-Off Date.
          </div>
        ) : (
          <>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Exact Age on Selected Date
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <div>
                    <span className="font-display text-4xl font-bold text-[#155EEF] font-mono tabular-nums">
                      {result.years}
                    </span>{' '}
                    <span className="text-base font-medium text-[#172033]">Years</span>
                  </div>
                  <div>
                    <span className="font-display text-4xl font-bold text-[#172033] font-mono tabular-nums">
                      {result.months}
                    </span>{' '}
                    <span className="text-base font-medium text-slate-600">Months</span>
                  </div>
                  <div>
                    <span className="font-display text-4xl font-bold text-[#172033] font-mono tabular-nums">
                      {result.days}
                    </span>{' '}
                    <span className="text-base font-medium text-slate-600">Days</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#E2E8F0]">
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-xs text-slate-500">Total Months</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#172033] mt-0.5">
                    {result.totalMonths.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-xs text-slate-500">Total Weeks</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#172033] mt-0.5">
                    {result.totalWeeks.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-xs text-slate-500">Total Days</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#172033] mt-0.5">
                    {result.totalDays.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <p className="text-xs text-slate-500">Next Birthday</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#155EEF] mt-0.5">
                    {result.nextBirthdayDays} days
                  </p>
                  <p className="text-[11px] text-slate-500">{result.nextBirthdayDateStr}</p>
                </div>
              </div>
            </div>

            {eligibility && (
              <div
                className={`border rounded-xl p-5 flex items-start gap-3.5 ${
                  eligibility.eligible
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-red-50 border-red-200 text-red-950'
                }`}
              >
                {eligibility.eligible ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="space-y-1 text-sm">
                  <p className="font-display font-semibold">
                    {eligibility.eligible
                      ? 'Eligible under configured age limits'
                      : 'Outside configured age limits'}
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">
                    Configured window: <span className="font-mono tabular-nums font-medium">{minAge}</span> to{' '}
                    <span className="font-mono tabular-nums font-medium">{eligibility.effectiveMax}</span> years
                    {relaxationYears > 0 ? ` (base ${maxAge} + ${relaxationYears} yrs relaxation)` : ''}.
                    {!eligibility.meetsMin && ` Candidate is under the ${minAge}-year minimum age.`}
                    {!eligibility.meetsMax && ` Candidate exceeds the ${eligibility.effectiveMax}-year upper age ceiling.`}
                  </p>
                  <p className="text-xs opacity-75">
                    Always confirm exact date-of-birth range ("not earlier than / not later than") in your official exam notification.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
