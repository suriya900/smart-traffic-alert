
import React, { useState } from 'react';
import { UserProfile, EmergencyContact } from '../types';

interface Props {
  profile: UserProfile;
  onUpdate: (updatedProfile: UserProfile) => void;
}

const UserProfileComponent: React.FC<Props> = ({ profile, onUpdate }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [isEditing, setIsEditing] = useState(false);

  const handleTogglePreference = (key: keyof UserProfile['preferences']) => {
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: !prev.preferences[key]
      }
    }));
  };

  const handleContactChange = (id: string, field: keyof EmergencyContact, value: string) => {
    setFormData(prev => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.map(c => c.id === id ? { ...c, [field]: value } : c)
    }));
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Profile Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-600 shadow-xl">
            <img 
              src={formData.profilePic || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-slate-900 hover:bg-blue-700 transition-colors">
            <i className="fas fa-camera text-sm"></i>
          </button>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-2">{formData.name}</h2>
          <p className="text-slate-400 flex items-center justify-center md:justify-start gap-2">
            <i className="fas fa-envelope text-blue-500"></i> {formData.email}
          </p>
          <p className="text-slate-400 flex items-center justify-center md:justify-start gap-2 mt-1">
            <i className="fas fa-phone text-blue-500"></i> {formData.phone}
          </p>
        </div>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
            isEditing ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-slate-800 hover:bg-slate-700 text-blue-400 border border-slate-700'
          }`}
        >
          <i className={`fas ${isEditing ? 'fa-save' : 'fa-pen-to-square'}`}></i>
          {isEditing ? 'Save Profile' : 'Edit Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Personal & Notification Settings */}
        <div className="space-y-8">
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <i className="fas fa-user-gear text-blue-400"></i> Account Details
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Full Name</label>
                <input 
                  type="text"
                  disabled={!isEditing}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white disabled:opacity-50 transition-all focus:ring-2 focus:ring-blue-600 outline-none"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Phone Number</label>
                <input 
                  type="tel"
                  disabled={!isEditing}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white disabled:opacity-50 transition-all focus:ring-2 focus:ring-blue-600 outline-none"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
          </section>

          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <i className="fas fa-sliders text-purple-400"></i> Notification Preferences
            </h3>
            <div className="space-y-4">
              {[
                { key: 'voiceAlerts', label: 'Voice Alerts (Hands-free)', icon: 'fa-volume-high' },
                { key: 'pushNotifications', label: 'Push Notifications', icon: 'fa-bell' },
                { key: 'thresholdAlerts', label: '25% Delay Threshold Engine', icon: 'fa-gauge-high' }
              ].map((pref) => (
                <div key={pref.key} className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-slate-400">
                      <i className={`fas ${pref.icon}`}></i>
                    </div>
                    <span className="text-sm font-medium text-slate-300">{pref.label}</span>
                  </div>
                  <button 
                    disabled={!isEditing}
                    onClick={() => handleTogglePreference(pref.key as keyof UserProfile['preferences'])}
                    className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                      formData.preferences[pref.key as keyof UserProfile['preferences']] ? 'bg-blue-600' : 'bg-slate-800'
                    } ${!isEditing && 'opacity-50 cursor-not-allowed'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${
                      formData.preferences[pref.key as keyof UserProfile['preferences']] ? 'right-1' : 'left-1'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Emergency Contacts */}
        <div className="space-y-8">
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <i className="fas fa-heart text-red-500"></i> Emergency Contacts
              </h3>
              {isEditing && (
                <button className="text-xs bg-slate-800 hover:bg-slate-700 text-blue-400 px-3 py-1 rounded-lg border border-slate-700">
                  + Add New
                </button>
              )}
            </div>
            <div className="space-y-4">
              {formData.emergencyContacts.map((contact) => (
                <div key={contact.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-900/20 rounded-xl flex items-center justify-center text-red-500">
                      <i className="fas fa-user-shield text-lg"></i>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Name</label>
                          <input 
                            disabled={!isEditing}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-red-500"
                            value={contact.name}
                            onChange={(e) => handleContactChange(contact.id, 'name', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Relation</label>
                          <input 
                            disabled={!isEditing}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-red-500"
                            value={contact.relationship}
                            onChange={(e) => handleContactChange(contact.id, 'relationship', e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Phone</label>
                        <input 
                          disabled={!isEditing}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-red-500"
                          value={contact.phone}
                          onChange={(e) => handleContactChange(contact.id, 'phone', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="bg-red-950/20 border border-red-900/30 p-4 rounded-xl">
                <p className="text-xs text-red-400 italic flex gap-2">
                  <i className="fas fa-info-circle"></i>
                  These contacts will be instantly notified when the SOS button is triggered.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default UserProfileComponent;
