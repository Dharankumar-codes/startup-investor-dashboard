import { useState, useRef, useEffect } from 'react';
import { FiSearch, FiX, FiArrowRight, FiUser, FiMapPin, FiTag } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function SearchBar({ searchQuery, setSearchQuery, startups = [], placeholder = "Search by startup, founder, sector, or city..." }) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery.trim().length > 0 && startups.length > 0) {
      const q = searchQuery.toLowerCase().trim();
      const filtered = startups.filter(s => 
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.founder.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q)
      ).slice(0, 5); // limit to 5 top auto-complete suggestions
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, startups]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSuggestion = (id) => {
    setShowSuggestions(false);
    navigate(`/startup/${id}`);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <FiSearch className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => {
            if (searchQuery.trim() && suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
          placeholder={placeholder}
          className="w-full pl-12 pr-10 py-3.5 text-sm rounded-2xl glass-input placeholder-slate-500 font-medium transition-all shadow-lg shadow-black/40"
        />
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery('');
              setShowSuggestions(false);
            }}
            className="absolute right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            aria-label="Clear Search"
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Auto-complete Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 glass-card rounded-2xl p-2 shadow-2xl border border-slate-700/80 overflow-hidden animate-in fade-in-50 slide-in-from-top-2 duration-200">
          <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-slate-800">
            Matching Startup Proposals ({suggestions.length})
          </div>
          <div className="divide-y divide-slate-800/60 max-h-72 overflow-y-auto">
            {suggestions.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelectSuggestion(item.id)}
                className="p-3 hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <img 
                    src={item.logo} 
                    alt={item.name}
                    className="w-9 h-9 rounded-lg object-cover border border-slate-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=10b981&color=0f172a`;
                    }}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <FiTag className="w-3 h-3 text-emerald-400" />
                        {item.category}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <FiUser className="w-3 h-3 text-slate-400" />
                        {item.founder}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <FiMapPin className="w-3 h-3 text-slate-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {item.funding}
                  </span>
                  <FiArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
