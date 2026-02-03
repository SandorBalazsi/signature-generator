import { useState, useMemo, useEffect } from 'react'
import { Copy, RefreshCw, Check, Sparkles, Heart, Globe, Loader2 } from 'lucide-react'
import { supabase, isSupabaseConfigured } from './lib/supabaseClient'
import localSignatures from './data/signatures.json'
import FavoritesModal from './components/FavoritesModal'

const LANGUAGES = [
  { code: 'ch', label: 'CH', fullName: 'Schwiizerdütsch' },
  { code: 'de', label: 'DE', fullName: 'Deutsch' },
  { code: 'en', label: 'EN', fullName: 'English' },
]

function App() {
  // Data states
  const [signatures, setSignatures] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [dataSource, setDataSource] = useState('loading') // 'supabase' | 'local' | 'loading'
  
  const [currentSignature, setCurrentSignature] = useState(null)
  const [mode, setMode] = useState('auto') // 'auto' or 'manual'
  const [selectedMood, setSelectedMood] = useState('')
  const [language, setLanguage] = useState('ch') // Default to Swiss German
  const [copied, setCopied] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastExiting, setToastExiting] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  
  // Animation states
  const [heartBounce, setHeartBounce] = useState(false)
  const [refreshSpin, setRefreshSpin] = useState(false)
  const [copyShake, setCopyShake] = useState(false)
  const [cardPop, setCardPop] = useState(false)
  
  // Favorites state
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('signature-favorites')
    return saved ? JSON.parse(saved) : []
  })
  const [showFavoritesModal, setShowFavoritesModal] = useState(false)

  // Fetch signatures from Supabase or fall back to local JSON
  useEffect(() => {
    async function fetchSignatures() {
      setLoading(true)
      setError(null)

      // Check if Supabase is configured
      if (!isSupabaseConfigured()) {
        console.log('Supabase not configured, using local data')
        setSignatures(localSignatures)
        setDataSource('local')
        setLoading(false)
        return
      }

      try {
        const { data, error: supabaseError } = await supabase
          .from('signatures')
          .select('*')
          .eq('active', true)

        if (supabaseError) {
          throw supabaseError
        }

        if (!data || data.length === 0) {
          throw new Error('No data returned from Supabase')
        }

        // Map database columns to expected structure
        const mappedSignatures = data.map(row => ({
          id: row.id,
          tags: row.tags || [],
          content: {
            en: row.content_en || '',
            de: row.content_de || '',
            ch: row.content_ch || ''
          }
        }))

        setSignatures(mappedSignatures)
        setDataSource('supabase')
        console.log(`Loaded ${mappedSignatures.length} signatures from Supabase`)
      } catch (err) {
        console.error('Supabase fetch failed, falling back to local data:', err)
        setError(err.message)
        setSignatures(localSignatures)
        setDataSource('local')
      } finally {
        setLoading(false)
      }
    }

    fetchSignatures()
  }, [])

  // Persist favorites to localStorage
  useEffect(() => {
    localStorage.setItem('signature-favorites', JSON.stringify(favorites))
  }, [favorites])

  // Auto-detect mood based on day/time
  const autoDetectedMood = useMemo(() => {
    const now = new Date()
    const day = now.getDay()
    const hour = now.getHours()

    // Day of week
    if (day === 1) return { tag: 'monday', label: 'Monday Mode', emoji: '😮‍💨' }
    if (day === 5) return { tag: 'friday', label: 'Friday Vibes', emoji: '🎉' }
    if (day >= 2 && day <= 4) return { tag: 'midweek', label: 'Midweek Grind', emoji: '🐪' }

    // Time of day
    if (hour < 10) return { tag: 'morning', label: 'Early Bird', emoji: '☕' }
    if (hour >= 17) return { tag: 'weekend', label: 'Weekend Mode', emoji: '🌅' }

    // Default
    return { tag: 'midweek', label: 'Work Mode', emoji: '💼' }
  }, [])

  // Available moods for manual selection
  const manualMoods = [
    { tag: 'monday', label: 'Monday Blues', emoji: '😮‍💨' },
    { tag: 'midweek', label: 'Midweek Madness', emoji: '🐪' },
    { tag: 'friday', label: 'Friday Feels', emoji: '🎉' },
    { tag: 'coffee', label: 'Need Coffee', emoji: '☕' },
    { tag: 'meetings', label: 'Meeting Overload', emoji: '📅' },
    { tag: 'passive-aggressive', label: 'Politely Annoyed', emoji: '😊' },
    { tag: 'nudge', label: 'Following Up', emoji: '👆' },
    { tag: 'holiday', label: 'Out of Office', emoji: '🏖️' },
    { tag: 'burnout', label: 'Running on Empty', emoji: '🔋' },
  ]

  // Get current mood based on mode
  const currentMood = useMemo(() => {
    if (mode === 'auto') return autoDetectedMood
    const found = manualMoods.find(m => m.tag === selectedMood)
    return found || manualMoods[0]
  }, [mode, selectedMood, autoDetectedMood])

  // Filter signatures based on current mood
  const filteredSignatures = useMemo(() => {
    if (signatures.length === 0) return []
    
    const filtered = signatures.filter(sig => 
      sig.tags && sig.tags.includes(currentMood.tag)
    )
    // If no matches, return all signatures
    if (filtered.length === 0) {
      return signatures
    }
    return filtered
  }, [currentMood, signatures])

  const generateSignature = (withAnimation = false) => {
    if (filteredSignatures.length === 0) return
    
    if (withAnimation) {
      // Trigger animations
      setRefreshSpin(true)
      setCardPop(true)
      setTimeout(() => setRefreshSpin(false), 500)
      setTimeout(() => setCardPop(false), 200)
    }
    
    const randomIndex = Math.floor(Math.random() * filteredSignatures.length)
    setCurrentSignature(filteredSignatures[randomIndex])
  }

  // Generate initial signature when signatures are loaded
  useEffect(() => {
    if (!loading && signatures.length > 0 && !currentSignature) {
      generateSignature()
    }
  }, [loading, signatures])

  // Regenerate when mood changes
  useEffect(() => {
    if (signatures.length > 0) {
      generateSignature()
    }
  }, [currentMood])

  // Check if current signature is a favorite
  const isFavorite = currentSignature && favorites.includes(currentSignature.id)

  // Get signature text in current language
  const getSignatureText = (signature) => {
    if (!signature) return ''
    return signature.content?.[language] || signature.content?.en || ''
  }

  // Toggle favorite
  const toggleFavorite = (id) => {
    // Trigger heart animation
    setHeartBounce(true)
    setTimeout(() => setHeartBounce(false), 400)
    
    if (favorites.includes(id)) {
      setFavorites(prev => prev.filter(fid => fid !== id))
      showToastNotification('Removed from favorites')
    } else {
      setFavorites(prev => [...prev, id])
      showToastNotification('Added to favorites! ❤️')
    }
  }

  // Show toast notification
  const showToastNotification = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setToastExiting(false)
    
    setTimeout(() => {
      setToastExiting(true)
      setTimeout(() => {
        setShowToast(false)
      }, 300)
    }, 2000)
  }

  const copyToClipboard = async (text) => {
    const textToCopy = text || getSignatureText(currentSignature)
    if (!textToCopy) return
    
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setCopyShake(true)
      showToastNotification('Copied to clipboard')
      
      setTimeout(() => setCopyShake(false), 300)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-8">
      {/* Main Card */}
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-2">
              Signature Generator
            </h1>
            <p className="text-slate-500 text-sm">
              Elevate your email sign-off game
            </p>
          </div>
          
          {/* Favorites Button */}
          <button
            onClick={() => setShowFavoritesModal(true)}
            className="relative p-3 hover:bg-white rounded-xl transition-all group hover:shadow-md hover:-translate-y-0.5"
            title="My Saved Signatures"
          >
            <Heart 
              size={22} 
              className={`transition-all group-hover:scale-110 ${
                favorites.length > 0 
                  ? 'text-red-500 fill-red-500 group-hover:animate-pulse' 
                  : 'text-slate-400 group-hover:text-slate-600'
              }`} 
            />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {favorites.length}
              </span>
            )}
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          
          {/* Language Toggle */}
          <div className="flex items-center justify-center gap-1 mb-6">
            <Globe size={16} className="text-slate-400 mr-2" />
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all hover:-translate-y-0.5 ${
                  language === lang.code
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:shadow'
                }`}
                title={lang.fullName}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Mode Toggle */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <button
              onClick={() => setMode('auto')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:-translate-y-0.5 ${
                mode === 'auto'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:shadow'
              }`}
            >
              <Sparkles size={14} className={`inline mr-2 ${mode === 'auto' ? 'animate-pulse' : ''}`} />
              Auto-Detect
            </button>
            <button
              onClick={() => {
                setMode('manual')
                if (!selectedMood) setSelectedMood(manualMoods[0].tag)
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover:-translate-y-0.5 ${
                mode === 'manual'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:shadow'
              }`}
            >
              Manual
            </button>
          </div>

          {/* Current Vibe Container */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-slate-100 rounded-full">
              <span className="text-lg">{currentMood.emoji}</span>
              
              {mode === 'auto' ? (
                <span className="text-sm text-slate-600">
                  <span className="font-medium">Current Vibe:</span>{' '}
                  <span>{currentMood.label}</span>
                </span>
              ) : (
                <select
                  value={selectedMood}
                  onChange={(e) => setSelectedMood(e.target.value)}
                  className="bg-transparent text-sm text-slate-700 font-medium focus:outline-none cursor-pointer pr-6"
                  style={{ 
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right center',
                    backgroundSize: '14px'
                  }}
                >
                  {manualMoods.map(mood => (
                    <option key={mood.tag} value={mood.tag}>
                      {mood.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Signature Display */}
          <div className={`min-h-[140px] flex items-center justify-center mb-8 ${cardPop ? 'pop' : ''}`}>
            {loading ? (
              <div className="flex flex-col items-center gap-3 text-slate-400">
                <Loader2 size={32} className="animate-spin" />
                <p className="text-sm">Loading signatures...</p>
              </div>
            ) : currentSignature ? (
              <p className="text-xl md:text-2xl lg:text-3xl text-center text-slate-800 leading-relaxed font-medium">
                "{getSignatureText(currentSignature)}"
              </p>
            ) : (
              <p className="text-slate-400 text-center">
                No signatures available
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => generateSignature(true)}
              disabled={loading || filteredSignatures.length === 0}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw size={18} className={refreshSpin ? 'spin-once' : ''} />
              Generate New
            </button>
            
            <button
              onClick={() => copyToClipboard()}
              disabled={!currentSignature || loading}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md hover:-translate-y-0.5 ${copyShake ? 'shake' : ''}`}
            >
              {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>

            {/* Favorite Button */}
            <button
              onClick={() => currentSignature && toggleFavorite(currentSignature.id)}
              disabled={!currentSignature || loading}
              className={`px-4 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md hover:-translate-y-0.5 ${
                isFavorite
                  ? 'bg-red-50 border-2 border-red-200 hover:bg-red-100'
                  : 'border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart 
                size={18} 
                className={`transition-all ${heartBounce ? 'heart-bounce' : ''} ${
                  isFavorite 
                    ? 'text-red-500 fill-red-500' 
                    : 'text-slate-400'
                }`} 
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-slate-400 text-xs">
            {loading ? 'Loading...' : `${filteredSignatures.length} signatures available for this mood`}
          </p>
          {!loading && (
            <p className="text-slate-300 text-[10px] mt-1">
              Data source: {dataSource === 'supabase' ? '☁️ Cloud' : '📁 Local'}
            </p>
          )}
        </div>
      </div>

      {/* Favorites Modal */}
      <FavoritesModal
        isOpen={showFavoritesModal}
        onClose={() => setShowFavoritesModal(false)}
        favorites={favorites}
        signatures={signatures}
        onRemove={(id) => toggleFavorite(id)}
        onCopy={(text) => copyToClipboard(text)}
        language={language}
      />

      {/* Toast Notification */}
      {showToast && (
        <div 
          className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-slate-900 text-white rounded-xl shadow-2xl flex items-center gap-3 z-50 ${
            toastExiting ? 'toast-exit' : 'toast-enter'
          }`}
        >
          <Check size={18} className="text-green-400" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}
    </div>
  )
}

export default App
