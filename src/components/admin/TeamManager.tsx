import React, { useState } from 'react';
import { TeamMember } from '../../types';
import { storage } from '../../services/storage';
import { CloudinaryUploader } from '../common/CloudinaryUploader';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Users, 
  X, 
  Mail, 
  Linkedin, 
  Github,
  CheckCircle2
} from 'lucide-react';

interface TeamManagerProps {
  team: TeamMember[];
  onRefresh: () => void;
}

export const TeamManager: React.FC<TeamManagerProps> = ({ team, onRefresh }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: 'Engineering',
    bio: '',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    image_public_id: 'technova/team/portrait_alexander_cdn',
    email: '',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    skills: ['Architecture', 'PHP', 'MySQL', 'DevOps'],
  });

  const [skillInput, setSkillInput] = useState('');

  const filtered = team.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenCreate = () => {
    setFormData({
      name: '',
      position: 'Senior Software Architect',
      department: 'Engineering',
      bio: 'Enterprise systems specialist with over 8 years in high-concurrency architectures.',
      image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
      image_public_id: 'technova/team/portrait_alexander_cdn',
      email: 'engineer@technovasolutions.com',
      linkedin_url: 'https://linkedin.com',
      github_url: 'https://github.com',
      skills: ['PHP 8', 'MySQL PDO', 'Docker', 'Kubernetes'],
    });
    setIsCreating(true);
    setEditingMember(null);
  };

  const handleOpenEdit = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      position: member.position,
      department: member.department,
      bio: member.bio,
      image_url: member.image_url,
      image_public_id: member.image_public_id || 'technova/team/default',
      email: member.email || '',
      linkedin_url: member.linkedin_url || '',
      github_url: member.github_url || '',
      skills: member.skills || [],
    });
    setIsCreating(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Remove this team member from the MySQL team_members table?')) {
      storage.deleteTeamMember(id);
      onRefresh();
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingMember) {
      storage.updateTeamMember(editingMember.id, formData);
    } else {
      storage.addTeamMember({
        ...formData,
        order_index: 0,
      });
    }

    setIsCreating(false);
    setEditingMember(null);
    onRefresh();
  };

  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
    setSkillInput('');
  };

  const handleRemoveSkill = (index: number) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  return (
    <div id="team-manager-view" className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono bg-indigo-500/20 text-indigo-400 px-2.5 py-0.5 rounded-full border border-indigo-500/30">
              MySQL Table: team_members ({team.length} records)
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Manage Engineering & Leadership Team
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Maintain executive profiles and senior personnel records with Cloudinary portraits.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Team Member
        </button>
      </div>

      {/* Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search team members by name, role, or department..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Team Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-mono">ID</th>
                <th className="py-3.5 px-4">Profile</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Core Skills</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filtered.map((member) => (
                <tr key={member.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-400 font-bold">#{member.id}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={member.image_url}
                        alt={member.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-700 bg-slate-800"
                      />
                      <div>
                        <div className="font-bold text-white">{member.name}</div>
                        <div className="text-[11px] text-blue-400">{member.position}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px] border border-slate-700">
                      {member.department}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-400">
                    {member.email || '-'}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {member.skills?.slice(0, 3).map((s, i) => (
                        <span key={i} className="bg-slate-950 text-slate-400 text-[10px] px-1.5 py-0.5 rounded border border-slate-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(member)}
                        className="p-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer"
                        title="Edit Member"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(member.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
                        title="Delete Member"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {(isCreating || editingMember) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-left">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {editingMember ? `Edit Team Member (MySQL ID: #${editingMember.id})` : 'Add New Team Member'}
                </h3>
                <p className="text-xs text-slate-400">Stores directly to MySQL team_members table</p>
              </div>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingMember(null);
                }}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Alexander Vance"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Job Title / Position *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="e.g. Chief Executive Officer & Architect"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Department
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Executive Leadership">Executive Leadership</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Cloud Operations">Cloud Operations</option>
                    <option value="Product & Design">Product & Design</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@technovasolutions.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              {/* Cloudinary Picker */}
              <CloudinaryUploader
                currentUrl={formData.image_url}
                currentPublicId={formData.image_public_id}
                onImageSelected={(url, publicId) => {
                  setFormData({
                    ...formData,
                    image_url: url,
                    image_public_id: publicId,
                  });
                }}
                folder="technova/team"
                label="Executive Portrait (Cloudinary Hosted)"
              />

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Professional Biography
                </label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Senior background, education, accomplishments, certifications..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Skills */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Competencies & Skills
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Add skill (e.g. Zero-Trust Architecture)"
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs rounded-xl font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(idx)}
                        className="text-slate-500 hover:text-red-400"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingMember(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-500/20"
                >
                  {editingMember ? 'Update Member Record' : 'Save Member to MySQL'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
