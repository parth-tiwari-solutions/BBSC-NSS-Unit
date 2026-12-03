import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, Mail, MapPin, Phone, Search, Trash2 } from 'lucide-react';
import { ActivityCategory, NssSiteData, UserRole, VolunteerApplication } from '../types/nss';

interface ContactPageProps {
  data: NssSiteData;
  editMode: boolean;
  userRole: UserRole;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
  applications: VolunteerApplication[];
  onSubmitApplication: (app: VolunteerApplication) => void;
  onDeleteApplication: (id: string) => void;
}

const INTEREST_AREAS: ActivityCategory[] = [
  'Blood Donation Camp',
  'Tree Plantation',
  'Swachh Bharat Abhiyan',
  'Health Check-up Camp',
  'Digital Literacy',
  'Women Empowerment',
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

export const ContactPage: React.FC<ContactPageProps> = ({
  data,
  editMode,
  userRole,
  onUpdateData,
  applications,
  onSubmitApplication,
  onDeleteApplication,
}) => {
  const { contact } = data;

  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('B.Sc. First Year');
  const [rollNumber, setRollNumber] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [interestArea, setInterestArea] = useState<ActivityCategory>('Tree Plantation');
  const [motivation, setMotivation] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedApp, setConfirmedApp] = useState<VolunteerApplication | null>(null);

  const [searchQuery, setSearchQuery] = useState('');

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return applications;
    return applications.filter(
      (app) =>
        app.fullName.toLowerCase().includes(q) ||
        app.className.toLowerCase().includes(q) ||
        app.rollNumber.toLowerCase().includes(q) ||
        app.interestArea.toLowerCase().includes(q)
    );
  }, [applications, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !rollNumber.trim() || !email.trim() || !phone.trim()) {
      setFormError('Please complete all required volunteer registration fields.');
      return;
    }

    const newApplication: VolunteerApplication = {
      id: `NSS-${new Date().getFullYear()}-${String(applications.length + 1).padStart(3, '0')}-${Math.floor(
        100 + Math.random() * 900
      )}`,
      fullName: fullName.trim(),
      className: className.trim(),
      rollNumber: rollNumber.trim(),
      email: email.trim(),
      phone: phone.trim(),
      bloodGroup,
      interestArea,
      motivation: motivation.trim() || 'Committed to community service under the NSS motto.',
      submittedAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onSubmitApplication(newApplication);
    setConfirmedApp(newApplication);

    setFullName('');
    setRollNumber('');
    setEmail('');
    setPhone('');
    setMotivation('');
  };

  const handleExportCsv = () => {
    if (applications.length === 0) return;
    const headers = [
      'Application ID',
      'Full Name',
      'Class',
      'Roll Number',
      'Email',
      'Phone',
      'Blood Group',
      'Preferred Wing',
      'Motivation',
      'Submitted At',
    ];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = applications.map((a) =>
      [
        a.id,
        a.fullName,
        a.className,
        a.rollNumber,
        a.email,
        a.phone,
        a.bloodGroup,
        a.interestArea,
        a.motivation,
        a.submittedAt,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bbsc_nss_volunteer_applications.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#003399] text-white border-b border-[#002266]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
            Enrollment & Unit Office
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#FFD700]">
            Join NSS & Contact Us
          </h1>
          <p className="mt-3 text-base text-blue-100 max-w-2xl leading-relaxed">
            Enroll as an NSS volunteer for the academic session, review saved applications stored in your browser, or connect with our Programme Officers.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Volunteer Registration Form */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="pb-5 border-b border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
                Student Enrollment
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#003399]">
                NSS Volunteer Registration Form
              </h2>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                {contact.registrationNote}
              </p>
            </div>

            {confirmedApp && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 space-y-1.5"
              >
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Application Submitted & Saved Successfully</span>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  Thank you, <strong>{confirmedApp.fullName}</strong> ({confirmedApp.className}). Your reference number is{' '}
                  <span className="font-mono font-semibold">{confirmedApp.id}</span>, recorded on{' '}
                  {confirmedApp.submittedAt}.
                </p>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-[#CC0000]"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name *
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Aarav Deshmukh"
                    className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                  />
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Class & Stream *
                  <select
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                  >
                    <option value="B.Sc. First Year">B.Sc. First Year</option>
                    <option value="B.Sc. Second Year">B.Sc. Second Year</option>
                    <option value="B.Sc. Third Year">B.Sc. Third Year</option>
                    <option value="B.C.A. / B.Sc. Computer Science">B.C.A. / B.Sc. Computer Science</option>
                    <option value="M.Sc. Postgraduate">M.Sc. Postgraduate</option>
                  </select>
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  College Roll Number *
                  <input
                    type="text"
                    required
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder="e.g., BBSC-2026-142"
                    className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                  />
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Blood Group
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                  >
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Email Address *
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                  />
                </label>

                <label className="block text-xs font-semibold text-slate-700">
                  Mobile Number *
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                  />
                </label>
              </div>

              <label className="block text-xs font-semibold text-slate-700">
                Preferred Service Wing
                <select
                  value={interestArea}
                  onChange={(e) => setInterestArea(e.target.value as ActivityCategory)}
                  className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                >
                  {INTEREST_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Why do you wish to join NSS?
                <textarea
                  rows={3}
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Briefly share your interest in community service, social initiatives, or the 7-Day Special Camp..."
                  className="mt-1.5 w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-normal text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                />
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#CC0000] text-white text-sm font-semibold hover:bg-[#a80000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003399]"
                >
                  Submit Volunteer Application
                </button>
              </div>
            </form>
          </div>

          {/* College Contact Details Card */}
          <aside className="lg:col-span-5 rounded-xl bg-[#003399] text-white p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
                Official Contact Details
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#FFD700]">
                NSS Unit Office
              </h2>
            </div>

            {editMode ? (
              <div className="space-y-3 bg-[#002266] p-4 rounded-lg border border-[#D4AF37]/40 text-xs">
                <label className="block">
                  <span className="text-[#FFD700] font-semibold">College Name</span>
                  <input
                    type="text"
                    value={contact.collegeFullName}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, collegeFullName: e.target.value },
                      }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900"
                  />
                </label>
                <label className="block">
                  <span className="text-[#FFD700] font-semibold">Address</span>
                  <textarea
                    rows={2}
                    value={contact.address}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, address: e.target.value },
                      }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900"
                  />
                </label>
                <label className="block">
                  <span className="text-[#FFD700] font-semibold">Email</span>
                  <input
                    type="text"
                    value={contact.email}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, email: e.target.value },
                      }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900"
                  />
                </label>
                <label className="block">
                  <span className="text-[#FFD700] font-semibold">Phone</span>
                  <input
                    type="text"
                    value={contact.phone}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, phone: e.target.value },
                      }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900"
                  />
                </label>
                <label className="block">
                  <span className="text-[#FFD700] font-semibold">Social Handle</span>
                  <input
                    type="text"
                    value={contact.socialHandle}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, socialHandle: e.target.value },
                      }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900"
                  />
                </label>
                <label className="block">
                  <span className="text-[#FFD700] font-semibold">Office Hours</span>
                  <input
                    type="text"
                    value={contact.officeHours}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, officeHours: e.target.value },
                      }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 rounded bg-white text-slate-900"
                  />
                </label>
              </div>
            ) : (
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3 pb-4 border-b border-white/15">
                  <MapPin className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#FFD700]">
                      Campus Address
                    </dt>
                    <dd className="mt-1 text-blue-50 leading-relaxed">
                      <span className="font-semibold block">{contact.collegeFullName}</span>
                      {contact.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-white/15">
                  <Mail className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#FFD700]">
                      Official Email & Social
                    </dt>
                    <dd className="mt-1 text-blue-50 space-y-0.5">
                      <span className="block">{contact.email}</span>
                      <span className="block text-blue-200 text-xs">
                        Instagram / Handle: {contact.socialHandle}
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-white/15">
                  <Phone className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#FFD700]">
                      Telephone & Office Hours
                    </dt>
                    <dd className="mt-1 text-blue-50 space-y-0.5">
                      <span className="block tabular-nums">{contact.phone}</span>
                      <span className="block text-blue-200 text-xs">{contact.officeHours}</span>
                    </dd>
                  </div>
                </div>
              </dl>
            )}

            <div className="rounded-lg bg-[#002266] border border-[#D4AF37]/30 p-4 text-xs text-blue-100 leading-relaxed">
              <strong className="text-[#FFD700] block mb-1">Programme Officers</strong>
              Mr. Vivek Panpaliya & Dr. Manisha Golcha · Under the patronage of Principal Dr. Deepak Dhote.
            </div>
          </aside>
        </div>

        {/* Saved Applications Viewer */}
        <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6D0B]">
                Local Registry ({applications.length} Saved)
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#003399]">
                Saved Volunteer Applications Viewer
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, roll no, wing..."
                  aria-label="Search saved volunteer applications"
                  className="pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#003399]/30 focus:border-[#003399]"
                />
              </div>

              {applications.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#003399] text-white text-xs sm:text-sm font-semibold hover:bg-[#002266] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
              <p className="font-serif text-lg font-semibold text-[#003399]">
                {applications.length === 0
                  ? 'No Volunteer Applications Submitted Yet'
                  : 'No matching applications found'}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {applications.length === 0
                  ? 'Submit the Volunteer Registration Form above to see records persisted automatically in localStorage.'
                  : 'Try adjusting your search query.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredApplications.map((app) => (
                <article
                  key={app.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#CC0000]">{app.id}</p>
                      <h3 className="font-serif text-lg font-bold text-[#003399]">
                        {app.fullName}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {app.className} · Roll No: {app.rollNumber} · Blood Group: {app.bloodGroup}
                      </p>
                    </div>
                    {userRole === 'administrator' && (
                      <button
                        type="button"
                        onClick={() => onDeleteApplication(app.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#CC0000] hover:underline shrink-0"
                        title="Delete application"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">{app.motivation}</p>

                  <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      Wing: <strong className="text-slate-700">{app.interestArea}</strong>
                    </span>
                    <span className="tabular-nums">{app.submittedAt}</span>
                  </div>

                  <div className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                    <span>Email: {app.email}</span>
                    <span className="tabular-nums">Phone: {app.phone}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </div>
  );
};
