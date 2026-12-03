import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { NssSiteData, TeamMember } from '../types/nss';
import { MediaFrame } from '../components/VisualFallback';
import { PhotoControl } from '../components/PhotoControl';

interface TeamPageProps {
  data: NssSiteData;
  editMode: boolean;
  onUpdateData: (updater: (prev: NssSiteData) => NssSiteData) => void;
}

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.|Prof\.)\s*/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export const TeamPage: React.FC<TeamPageProps> = ({ data, editMode, onUpdateData }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftRole, setDraftRole] = useState('');
  const [draftGroup, setDraftGroup] = useState<'leadership' | 'student'>('student');
  const [draftDept, setDraftDept] = useState('');
  const [draftBio, setDraftBio] = useState('');
  const [draftImageUrl, setDraftImageUrl] = useState('');

  const leadership = data.team.filter((m) => m.group === 'leadership');
  const students = data.team.filter((m) => m.group === 'student');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim() || !draftRole.trim()) return;

    const newMember: TeamMember = {
      id: `team-${Date.now()}`,
      name: draftName.trim(),
      role: draftRole.trim(),
      group: draftGroup,
      department: draftDept.trim() || 'NSS Unit, BBSC Amravati',
      bio: draftBio.trim() || 'Active NSS coordinator contributing to social outreach.',
      imageUrl: draftImageUrl,
    };

    onUpdateData((prev) => ({
      ...prev,
      team: [...prev.team, newMember],
    }));

    setDraftName('');
    setDraftRole('');
    setDraftDept('');
    setDraftBio('');
    setDraftImageUrl('');
    setShowAddForm(false);
  };

  const handleUpdateMember = (id: string, patch: Partial<TeamMember>) => {
    onUpdateData((prev) => ({
      ...prev,
      team: prev.team.map((member) => (member.id === id ? { ...member, ...patch } : member)),
    }));
  };

  const handleDeleteMember = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      team: prev.team.filter((member) => member.id !== id),
    }));
  };

  const renderMemberCard = (member: TeamMember) => (
    <article
      key={member.id}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
    >
      <div>
        <MediaFrame
          imageUrl={member.imageUrl}
          alt={`${member.name} — ${member.role}`}
          category={member.group === 'leadership' ? 'Leadership' : 'Student'}
          initials={getInitials(member.name)}
          aspectClass="aspect-[4/3]"
        />

        <div className="p-5 space-y-2.5">
          {editMode ? (
            <div className="space-y-2">
              <input
                type="text"
                value={member.name}
                onChange={(e) => handleUpdateMember(member.id, { name: e.target.value })}
                className="w-full px-2.5 py-1 rounded border border-slate-300 font-serif text-base font-bold text-[#003399]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={member.role}
                  onChange={(e) => handleUpdateMember(member.id, { role: e.target.value })}
                  className="px-2 py-1 rounded border border-slate-300 text-xs font-semibold text-[#CC0000]"
                />
                <select
                  value={member.group}
                  onChange={(e) =>
                    handleUpdateMember(member.id, {
                      group: e.target.value as 'leadership' | 'student',
                    })
                  }
                  className="px-2 py-1 rounded border border-slate-300 text-xs"
                >
                  <option value="leadership">Leadership</option>
                  <option value="student">Student Leader</option>
                </select>
              </div>
              <input
                type="text"
                value={member.department}
                onChange={(e) => handleUpdateMember(member.id, { department: e.target.value })}
                className="w-full px-2 py-1 rounded border border-slate-300 text-xs"
              />
              <textarea
                rows={3}
                value={member.bio}
                onChange={(e) => handleUpdateMember(member.id, { bio: e.target.value })}
                className="w-full px-2 py-1 rounded border border-slate-300 text-xs text-slate-700"
              />
              <PhotoControl
                compact
                currentUrl={member.imageUrl}
                label="Portrait Photo"
                onUpdate={(url) => handleUpdateMember(member.id, { imageUrl: url })}
              />
            </div>
          ) : (
            <>
              <p className="text-xs font-semibold text-[#CC0000]">{member.role}</p>
              <h3 className="font-serif text-xl font-bold text-[#003399] leading-snug">
                {member.name}
              </h3>
              <p className="text-xs font-medium text-slate-500">{member.department}</p>
              <p className="pt-1 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
            </>
          )}
        </div>
      </div>

      {editMode && (
        <div className="px-5 py-2.5 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={() => handleDeleteMember(member.id)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#CC0000] hover:underline"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove Member</span>
          </button>
        </div>
      )}
    </article>
  );

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#003399] text-white border-b border-[#002266]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD700]">
              Unit Governance & Cadets
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#FFD700]">
              Leadership & Student Representatives
            </h1>
            <p className="mt-3 text-base text-blue-100 max-w-2xl leading-relaxed">
              Faculty guidance and dedicated student coordinators steering the NSS Unit of Brijlal Biyani Science College, Amravati.
            </p>
          </div>

          {editMode && (
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFD700] text-[#002266] text-sm font-bold hover:bg-[#f2cc00] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddForm ? 'Close Form' : 'Add Team Member'}</span>
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Add Team Member Form (Edit Mode) */}
        {editMode && showAddForm && (
          <form
            onSubmit={handleAddMember}
            className="rounded-xl border border-[#003399]/30 bg-slate-50 p-6 space-y-4"
          >
            <h2 className="font-serif text-xl font-bold text-[#003399]">Add Team Member</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <label className="block text-xs font-semibold text-slate-700">
                Full Name *
                <input
                  type="text"
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="e.g., Snehal Deshmukh"
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Role / Designation *
                <input
                  type="text"
                  required
                  value={draftRole}
                  onChange={(e) => setDraftRole(e.target.value)}
                  placeholder="e.g., Volunteer Secretary"
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                />
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Section Group
                <select
                  value={draftGroup}
                  onChange={(e) => setDraftGroup(e.target.value as 'leadership' | 'student')}
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                >
                  <option value="leadership">Leadership</option>
                  <option value="student">Student Leaders</option>
                </select>
              </label>

              <label className="block text-xs font-semibold text-slate-700">
                Department / Wing
                <input
                  type="text"
                  value={draftDept}
                  onChange={(e) => setDraftDept(e.target.value)}
                  placeholder="e.g., B.Sc. Computer Science"
                  className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              Short Bio
              <textarea
                rows={2}
                value={draftBio}
                onChange={(e) => setDraftBio(e.target.value)}
                className="mt-1 w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-sm font-normal"
              />
            </label>

            <PhotoControl
              currentUrl={draftImageUrl}
              label="Portrait Photo (Optional)"
              onUpdate={(url) => setDraftImageUrl(url)}
            />

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#003399] text-white text-sm font-semibold hover:bg-[#002266]"
              >
                Save Member
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Leadership Section */}
        <div>
          <div className="pb-4 border-b border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6D0B]">
              Patron & Programme Officers
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
              Unit Leadership
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadership.map(renderMemberCard)}
          </div>
        </div>

        {/* Student Leaders Section */}
        <div>
          <div className="pb-4 border-b border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CC0000]">
              Cadet Coordinators
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#003399]">
              Student Leaders
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {students.map(renderMemberCard)}
          </div>
        </div>
      </section>
    </div>
  );
};
