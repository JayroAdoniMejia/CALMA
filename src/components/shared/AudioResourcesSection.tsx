import { useMemo, useState } from 'react'
import { AUDIO_RESOURCES, type AudioCategory, type AudioResource } from '../../data/audioResources'
import { CalmCard } from './CalmCard'

export function AudioResourcesSection() {
  const [activeTab, setActiveTab] = useState<AudioCategory>('predicas')
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)

  const items = useMemo(
    () => AUDIO_RESOURCES.filter((item) => item.category === activeTab),
    [activeTab],
  )

  const selectedResource: AudioResource | null = useMemo(
    () => AUDIO_RESOURCES.find((item) => item.videoId === activeVideoId) ?? null,
    [activeVideoId],
  )

  return (
    <CalmCard className="space-y-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">
            Recursos auditivos
          </h2>
          <p className="text-sm text-mut">
            Mensajes y adoraciones para acompañar tu calma cuando lo necesites.
          </p>
        </div>

        <div role="tablist" aria-label="Tipo de recurso auditivo" className="flex gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'predicas'}
            onClick={() => setActiveTab('predicas')}
            className={[
              'rounded-full border px-4 py-1.5 text-sm font-semibold cursor-pointer transition-colors',
              activeTab === 'predicas'
                ? 'border-transparent bg-acc text-acc-i'
                : 'border-line bg-cl text-mut hover:text-ink',
            ].join(' ')}
          >
            Prédicas (8)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'adoraciones'}
            onClick={() => setActiveTab('adoraciones')}
            className={[
              'rounded-full border px-4 py-1.5 text-sm font-semibold cursor-pointer transition-colors',
              activeTab === 'adoraciones'
                ? 'border-transparent bg-acc text-acc-i'
                : 'border-line bg-cl text-mut hover:text-ink',
            ].join(' ')}
          >
            Adoraciones (8)
          </button>
        </div>
      </div>

      {selectedResource && (
        <div className="space-y-2 rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg)_65%,transparent)] p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-ink">
              Reproduciendo: {selectedResource.title}
            </p>
            <button
              type="button"
              onClick={() => setActiveVideoId(null)}
              className="text-xs font-semibold text-mut underline underline-offset-4 hover:text-ink cursor-pointer"
            >
              Cerrar reproductor
            </button>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-xl">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${selectedResource.videoId}`}
              title={selectedResource.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const isPlaying = activeVideoId === item.videoId
          return (
            <li
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs text-mut">
                  <span>{item.focusTag}</span>
                  <span>{item.durationLabel}</span>
                </div>
                <h3 className="font-semibold text-ink leading-snug">{item.title}</h3>
                <p className="text-sm text-mut">{item.speakerOrArtist}</p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveVideoId(isPlaying ? null : item.videoId)}
                  className="rounded-full border border-line bg-cl px-3 py-1 text-xs font-semibold text-ink hover:bg-acc hover:text-acc-i cursor-pointer transition-colors"
                >
                  {isPlaying ? 'Ocultar' : 'Escuchar aquí'}
                </button>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-mut underline underline-offset-4 hover:text-ink"
                >
                  Abrir en YouTube
                </a>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="text-xs text-mut">
        La fe y la música ayudan a acompañar, pero no sustituyen la atención médica ni psicológica.
      </p>
    </CalmCard>
  )
}