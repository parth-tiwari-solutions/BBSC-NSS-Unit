import React, { useEffect, useMemo, useState } from 'react';
import {
  Send,
  Download,
  Search,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import {
  ActivityCategory,
  NssSiteData,
  UserRole,
  VolunteerApplication,
} from '../types/nss';

interface ContactPageProps {
  data: NssSiteData;
  editMode: boolean;
  userRole: UserRole;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
  applications: VolunteerApplication[];
  onSubmitApplication: (app: VolunteerApplication) => void;
  onDeleteApplication?: (id: string) => void;
}

const ADMIN_SESSION_KEY = 'nss_admin_logged_in';
const DEFAULT_WING = 'Tree Plantation' as ActivityCategory;

function checkIsAdminSession(): boolean {
  try {
    return window.localStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export const ContactPage: React.FC<ContactPageProps> = ({
  data,
  editMode,
  userRole,
  onUpdateData,
  applications,
  onSubmitApplication,
}) => {
  const [adminSessionFlag, setAdminSessionFlag] = useState<boolean>(() =>
    checkIsAdminSession()
  );

  useEffect(() => {
    const syncAuth = () => setAdminSessionFlag(checkIsAdminSession());
    window.addEventListener('nss-auth-change', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('nss-auth-change', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  const isAdministrator = userRole === 'administrator' && adminSessionFlag;
  const canEditContactInfo = isAdministrator && editMode;

  const wingOptions = useMemo<ActivityCategory[]>(() => {
    const fromActivities = Array.isArray(data?.activities)
      ? data.activities
          .map((act) => (act as { category?: unknown }).category)
          .filter((cat): cat is ActivityCategory => typeof cat === 'string' && cat.trim().length > 0)
      : [];
    return Array.from(new Set<ActivityCategory>([DEFAULT_WING, ...fromActivities]));
  }, [data]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [className, setClassName] = useState('B.Sc. First Year');
  const [rollNumber, setRollNumber] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [interestArea, setInterestArea] = useState<ActivityCategory>(DEFAULT_WING);
  const [motivation, setMotivation] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    const nowFormatted = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const newApplication: VolunteerApplication = {
      id: `NSS-2026-${Math.floor(100 + Math.random() * 900)}-${Math.floor(
        100 + Math.random() * 900
      )}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      className: className.trim(),
      rollNumber: rollNumber.trim(),
      bloodGroup: bloodGroup.trim(),
      interestArea,
      motivation: motivation.trim(),
      submittedAt: nowFormatted,
    };

    onSubmitApplication(newApplication);
    setFullName('');
    setEmail('');
    setPhone('');
    setClassName('B.Sc. First Year');
    setRollNumber('');
    setBloodGroup('');
    setInterestArea(DEFAULT_WING);
    setMotivation('');
    setSubmitted(true);
  };

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return applications;
    return applications.filter((app) =>
      [
        app.id,
        app.fullName,
        app.email,
        app.phone,
        app.className,
        app.rollNumber,
        app.bloodGroup,
        app.interestArea,
        app.motivation,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
  }, [applications, searchQuery]);

  const handleExportCsv = () => {
    if (!isAdministrator) return;
    const headers = [
      'ID',
      'Full Name',
      'Class',
      'Roll No',
      'Blood Group',
      'Wing / Interest',
      'Email',
      'Phone',
      'Motivation',
      'Submitted At',
    ];
    const escapeCsv = (val: unknown) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredApplications.map((app) =>
      [
        escapeCsv(app.id),
        escapeCsv(app.fullName),
        escapeCsv(app.className),
        escapeCsv(app.rollNumber),
        escapeCsv(app.bloodGroup),
        escapeCsv(app.interestArea),
        escapeCsv(app.email),
        escapeCsv(app.phone),
        escapeCsv(app.motivation),
        escapeCsv(app.submittedAt),
      ].join(',')
    );

    const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'nss-volunteer-applications.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <div className="border-b pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CC0000]">
          Volunteer Enrollment & Contact
        </p>
        <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
          Join NSS Unit
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Register as an NSS Volunteer at Brijlal Biyani Science College, Amravati.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#003399]">
              NSS Volunteer Application Form
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Fill in your details below to apply for the upcoming academic session.
            </p>
          </div>

          {submitted && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Thank you! Your NSS volunteer application has been submitted.
              </span>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-emerald-700 underline font-semibold shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Class / Year *
                </label>
                <select
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="B.Sc. First Year">B.Sc. First Year</option>
                  <option value="B.Sc. Second Year">B.Sc. Second Year</option>
                  <option value="B.Sc. Third Year">B.Sc. Third Year</option>
                  <option value="B.C.A. / B.Voc.">B.C.A. / B.Voc.</option>
                  <option value="M.Sc. First / Second Year">M.Sc. First / Second Year</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Roll No
                </label>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="e.g., 1"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Blood Group
                </label>
                <input
                  type="text"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  placeholder="e.g., O+"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Wing
              </label>
              <select
                value={interestArea}
                onChange={(e) =>
                  setInterestArea(e.target.value as ActivityCategory)
                }
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                {wingOptions.map((wingOption) => (
                  <option key={wingOption} value={wingOption}>
                    {wingOption}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Why do you want to join NSS?
              </label>
              <textarea
                rows={3}
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                placeholder="Briefly describe your interest in community service..."
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#CC0000] text-white text-sm font-semibold hover:bg-[#a80000] transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Submit Application</span>
            </button>
          </form>
        </section>

        <aside className="lg:col-span-5 rounded-2xl bg-[#003399] text-white p-6 space-y-5 shadow-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
              NSS Cell Office
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold text-white">
              {data.hero.collegeName}
            </h2>
          </div>

          {canEditContactInfo ? (
            <div className="space-y-3 bg-[#001747]/80 p-4 rounded-xl border border-[#D4AF37]/40">
              <div>
                <label className="block text-[11px] font-semibold text-blue-100 mb-1">
                  Office Address
                </label>
                <input
                  type="text"
                  value={data.contact?.address ?? 'Biyani Educational Campus, Amravati, Maharashtra'}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, address: e.target.value },
                    }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-white text-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-blue-100 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={data.contact?.email ?? 'nss.bbsc@gmail.com'}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value },
                    }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-white text-slate-900 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-blue-100 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={data.contact?.phone ?? '+91 (0721) 257-3251'}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, phone: e.target.value },
                    }))
                  }
                  className="w-full px-2.5 py-1.5 rounded bg-white text-slate-900 text-xs"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-sm text-blue-50">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FFD700] shrink-0 mt-1" />
                <span>
                  {data.contact?.address ??
                    'Brijlal Biyani Science College, Biyani Educational Campus, Amravati, Maharashtra'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>{data.contact?.email ?? 'nss.bbsc@gmail.com'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>{data.contact?.phone ?? '+91 (0721) 257-3251'}</span>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/15 text-xs text-blue-100 leading-relaxed">
            Selected volunteers complete 120 hours of regular social service activities per academic year and participate in the 7-day residential Special Camp.
          </div>
        </aside>
      </div>

      {/* STRICTLY ADMIN ONLY: Saved Volunteer Applications Viewer */}
      {isAdministrator && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B45309]">
                LOCAL REGISTRY ({applications.length} SAVED)
              </p>
              <h2 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#003399]">
                Saved Volunteer Applications Viewer
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, roll no, wing..."
                  className="pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs sm:text-sm w-56 sm:w-64"
                />
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#003399] text-white text-xs sm:text-sm font-semibold hover:bg-[#002266] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {filteredApplications.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              No matching volunteer applications found.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredApplications.map((app) => {
                const metaLine = [
                  app.className,
                  app.rollNumber ? `Roll No: ${app.rollNumber}` : '',
                  app.bloodGroup ? `Blood Group: ${app.bloodGroup}` : '',
                ]
                  .filter(Boolean)
                  .join(' · ');

                return (
                  <div
                    key={app.id}
                    className="border border-slate-200 rounded-xl p-5 bg-white space-y-2.5"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#CC0000]">
                      {app.id}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-[#003399]">
                      {app.fullName}
                    </h3>
                    {metaLine && (
                      <p className="text-xs text-slate-600">{metaLine}</p>
                    )}
                    {app.motivation && (
                      <p className="text-xs text-slate-700 pt-1">
                        {app.motivation}
                      </p>
                    )}
                    <div className="pt-2 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-800">
                        {app.interestArea ? `Wing: ${app.interestArea}` : ''}
                      </span>
                      <span className="text-slate-400">
                        {app.submittedAt || ''}
                      </span>
                    </div>
                    <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      {app.email && <span>Email: {app.email}</span>}
                      {app.phone && <span>Phone: {app.phone}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default ContactPage;