import { X, Copy, Trash2, Heart } from 'lucide-react'

function FavoritesModal({ isOpen, onClose, favorites, signatures = [], onRemove, onCopy, language = 'ch' }) {
  if (!isOpen) return null

  const favoriteSignatures = signatures.filter(sig => favorites.includes(sig.id))

  // Get signature text in current language
  const getSignatureText = (signature) => {
    if (!signature) return ''
    return signature.content?.[language] || signature.content?.en || ''
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 backdrop-enter"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col modal-enter"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                <Heart size={20} className="text-red-500 fill-red-500" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">My Saved Signatures</h2>
                <p className="text-sm text-slate-500">{favoriteSignatures.length} saved</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-all hover:rotate-90 hover:scale-110 active:scale-95"
            >
              <X size={20} className="text-slate-500" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {favoriteSignatures.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart size={28} className="text-slate-400" />
                </div>
                <p className="text-slate-600 font-medium mb-1">No favorites yet</p>
                <p className="text-slate-400 text-sm">Go find some signatures you love!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {favoriteSignatures.map((sig, index) => (
                  <div 
                    key={sig.id}
                    className="group p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all hover:shadow-md hover:-translate-y-0.5"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <p className="text-slate-700 text-sm leading-relaxed mb-3">
                      "{getSignatureText(sig)}"
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {sig.tags && sig.tags.slice(0, 2).map(tag => (
                          <span 
                            key={tag} 
                            className="text-[10px] px-2 py-0.5 bg-white rounded-full text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onCopy(getSignatureText(sig))}
                          className="p-2 hover:bg-white rounded-lg transition-all hover:scale-110 hover:shadow-sm active:scale-95"
                          title="Copy"
                        >
                          <Copy size={14} className="text-slate-500 hover:text-slate-700" />
                        </button>
                        <button
                          onClick={() => onRemove(sig.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-all hover:scale-110 hover:shadow-sm active:scale-95"
                          title="Remove from favorites"
                        >
                          <Trash2 size={14} className="text-slate-500 hover:text-red-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {favoriteSignatures.length > 0 && (
            <div className="p-4 border-t border-slate-100">
              <button
                onClick={onClose}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white rounded-xl font-medium transition-all hover:shadow-lg active:scale-[0.98]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default FavoritesModal
